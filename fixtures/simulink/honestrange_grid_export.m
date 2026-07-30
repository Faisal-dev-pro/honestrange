%% honestrange_grid_export.m — SPEC §5.5 steady-state grid export for HonestRange
%
%  Runs the ANL-validated v26 Tesla Model 3 Simscape model (AE_TeslaM3_LMDI)
%  at NINE steady-state operating points — 30/50/70 mph × −5/10/20 °C — and
%  writes the reference CSV that honestrange/fixtures/simulink/ has been
%  waiting for. This is the export that lets /methodology finally state a
%  grid validation figure, per HonestRange CLAUDE.md rules 1 & 3.
%
%  WHAT THIS EXPORT IS (and is not) — read before running:
%    • Powertrain + road-load + aux only. The v26 model has NO cabin-HVAC
%      model and NO battery thermal model. Every row therefore has hvac_w = 0,
%      and the HonestRange fixture harness must compare the ENGINE MINUS ITS
%      HVAC TERM against these totals. HVAC is validated separately from
%      measured ANL heater channels (fixtures/anl_d3/hvac_findings.md).
%    • Ambient temperature enters ONLY through air density: the coastdown
%      aero coefficient C_rl is scaled by rho(T)/1.225, exactly mirroring the
%      engine's ideal-gas air-density treatment. A_rl and B_rl are held at
%      their ANL coastdown values (measured ~20-25 °C).
%    • Vehicle: 2020 Tesla Model 3 LR AWD as tested by ANL (m = 1928 kg test
%      mass = 1847 curb + 81 ballast; gear 9.04). The HonestRange comparison
%      must use payload_kg = 81 against its 1847 kg catalogue mass.
%
%  PIPELINE: identical architecture to v26_run_*.m (fresh model load, Params,
%  gear literal + slprj purge guards, external road load, Pbatt_ws @ 10 Hz,
%  BMS offset P_aux_W=690 W + cable I²R) — so the chain of custody is:
%      HonestRange engine  →  this export  →  v26 model  →  ANL D3 (≤2.2%
%      BMS-net error on UDDS/HWFET/US06/WLTP, see PaperB dashboard).
%
%  RUNTIME: Ts = 5e-6 s. Each point simulates 360 s of drive time — expect
%  roughly WLTP-run-time × (360/1800) per point, × 9 points. Run overnight.
%
%  USAGE:
%      run('honestrange_grid_export.m');
%  Output: honestrange_power_draw_simulink_v26.csv (+ .mat) next to this file.
%  Copy the CSV to honestrange/fixtures/simulink/ and re-run npm test there.
%
%  NOTE: this script rewires the model's VelRef input from "Drive Cycle
%  Source" to a From Workspace block (CycleSpeed_FromWS) — the inverse of
%  what v26_run_WLTP.m §2 does. Re-run any v26_run_*.m afterwards and its
%  wiring check will restore Drive Cycle Source automatically.
%
%  Author: F. Shah Khan (pipeline) / HonestRange export harness, July 2026
% -------------------------------------------------------------------------

clear; clc;
fprintf('\n=================================================\n');
fprintf(' HONESTRANGE SPEC §5.5 GRID EXPORT (v26 model)\n');
fprintf('=================================================\n\n');

%% 1. Paths + fresh model load (mirrors v26_run_WLTP.m §1)
mdl = 'AE_TeslaM3_LMDI';
here      = fileparts(mfilename('fullpath'));
proj_root = char(java.io.File(fullfile(here, '..')).getCanonicalPath());
% If this script lives in scripts/, model/ is a sibling; adjust if moved.
if ~exist(fullfile(proj_root, 'model'), 'dir')
    proj_root = char(java.io.File(fullfile(here, '..', '..')).getCanonicalPath());
end
addpath(fullfile(proj_root, 'model'));
cd(fullfile(proj_root, 'model'));

if bdIsLoaded(mdl), bdclose(mdl); end
load_system(mdl);
run('AE_TeslaM3_LMDI_Params.m');

assert(abs(gear_ratio - 9.04) < 1e-6, ...
    'gear_ratio = %.4f, expected 9.04. Clear stale gear_override first.', gear_ratio);

%% 2. Rewire VelRef to a workspace-fed speed trace
ld    = [mdl '/Longitudinal_Driver'];
ld_ph = get_param(ld, 'PortHandles');
vl    = get_param(ld_ph.Inport(1), 'Line');
if vl ~= -1, delete_line(vl); end
try delete_block([mdl '/CycleSpeed_FromWS']); catch, end
add_block('simulink/Sources/From Workspace', [mdl '/CycleSpeed_FromWS'], ...
    'VariableName', 'cs_ts', 'SampleTime', '0.1', ...
    'Interpolate', 'on', 'ZeroCross', 'off');
add_line(mdl, 'CycleSpeed_FromWS/1', 'Longitudinal_Driver/1', 'autorouting', 'smart');
fprintf('2. VelRef now fed from workspace timeseries cs_ts.\n');

%% 3. Gear literal + Simscape cache guards (15 Jul incident protocol)
gear_blk = [mdl '/Vehicle_Dynamics/Simple Gear'];
set_param(gear_blk, 'ratio', sprintf('%.4f', gear_ratio));
slprj_path = fullfile(fileparts(which(mdl)), 'slprj');
if exist(slprj_path, 'dir'), rmdir(slprj_path, 's'); end

%% 4. Grid definition (SPEC §5.5) + constants shared with the engine
MPH2MS  = 1609.344/3600;
P0      = 101325;      % Pa   (ISO 2533 — same as engine)
R_AIR   = 287.05;      % J/(kg·K) (same as engine)
RHO_REF = 1.225;       % kg/m³ — density at which the ANL coastdown C_rl holds
speeds_mph = [30 50 70];
temps_c    = [-5 10 20];

T_RAMP  = 60;          % s, 0 → v ramp
T_END   = 360;         % s, total; steady window = last 240 s
W0      = 120;         % s, start of averaging window (after ramp + settle)

results = [];
row = 0;

%% 5. Run the grid
for ti = 1:numel(temps_c)
  Tamb  = temps_c(ti);
  rhoT  = P0 / (R_AIR * (Tamb + 273.15));
  scale = rhoT / RHO_REF;

  % Temperature-scaled road load: aero term only (mirrors engine physics).
  A_rl = P.veh.A_rl;
  B_rl = P.veh.B_rl;
  C_rl = P.veh.C_rl * scale;          %#ok<NASGU> % consumed by road-load block

  % Keep the driver feedforward and vehicle block consistent with rho(T).
  try
    drv = [mdl '/Longitudinal_Driver/Longitudinal Driver'];
    set_param(drv, 'aR', num2str(round(P.veh.mass * P.env.g * P.veh.Crr)));
    set_param(drv, 'bR', '0');
    set_param(drv, 'cR', num2str(0.5 * rhoT * P.veh.Cd * P.veh.A));
  catch, end

  for si = 1:numel(speeds_mph)
    v_mph = speeds_mph(si);
    v_ms  = v_mph * MPH2MS;
    row   = row + 1;

    % Constant-speed trace: ramp then hold.
    t  = (0:0.1:T_END)';
    v  = min(t / T_RAMP, 1) * v_ms;
    cs_ts = timeseries(v, t);        %#ok<NASGU> % consumed by CycleSpeed_FromWS

    set_param(mdl, 'StopTime', num2str(T_END));
    set_param(mdl, 'ReturnWorkspaceOutputs', 'off');

    fprintf('[%d/9] %d mph, %+d °C (rho %.4f, C_rl scale %.4f) ... ', ...
        row, v_mph, Tamb, rhoT, scale);
    tic; sim(mdl); wt = toc;

    % Steady-state window average of motor electrical power.
    Np    = numel(Pbatt_ws);
    tb    = (0:Np-1)' * 0.1;
    win   = tb >= W0;
    P_mot = mean(Pbatt_ws(win));

    % BMS level, exactly as v26_BMS_postprocess.m.
    P_bms  = P_mot + P_aux_W;
    I_bms  = P_bms / V_oc;
    P_bms  = P_bms + I_bms^2 * R_cable;

    % Component split for the CSV (engine-comparable buckets):
    aero_w   = (P.veh.C_rl * scale) * v_ms^3;
    roll_w   = (P.veh.A_rl + P.veh.B_rl * v_ms) * v_ms;
    aux_w    = P_aux_W;
    drive_w  = P_bms - aero_w - roll_w - aux_w;  % all powertrain+battery losses
    mi_per_kwh = v_mph / (P_bms / 1000);

    fprintf('BMS %.0f W (%.3f mi/kWh)  [%.1f min]\n', P_bms, mi_per_kwh, wt/60);

    results(row,:) = [v_mph, Tamb, aero_w, roll_w, drive_w, 0, aux_w, P_bms, mi_per_kwh]; %#ok<SAGROW>
  end
end

%% 6. Write CSV (schema of honestrange/fixtures/simulink/power_draw.csv)
out_csv = fullfile(here, 'honestrange_power_draw_simulink_v26.csv');
fid = fopen(out_csv, 'w');
fprintf(fid, '# provenance: REAL — exported %s from AE_TeslaM3_LMDI (v26), the\n', datestr(now,'yyyy-mm-dd'));
fprintf(fid, '#   author''s Simscape Tesla Model 3 LR AWD model, ANL D3-validated at BMS\n');
fprintf(fid, '#   level (<=2.2%% net Wh/km error on UDDS/HWFET/US06/WLTP, g=9.04).\n');
fprintf(fid, '# semantics: NO cabin HVAC and no battery-thermal model — hvac_w=0 on every\n');
fprintf(fid, '#   row; compare against the HonestRange engine WITH ITS HVAC TERM REMOVED.\n');
fprintf(fid, '#   Ambient enters via air density only (C_rl x rho(T)/1.225). Test mass\n');
fprintf(fid, '#   1928 kg = 1847 curb + 81 ballast -> engine payload_kg=81.\n');
fprintf(fid, '#   drivetrain_w = all powertrain+battery losses (BMS total minus road load\n');
fprintf(fid, '#   minus aux); aux_w = 690 W measured (DCDC + idle front motor, ANL WP3+WP7).\n');
fprintf(fid, '# grid: SPEC §5.5 — 30/50/70 mph x -5/10/20 C, dry, steady-state window\n');
fprintf(fid, '#   %d-%d s of a %d s constant-speed run at 10 Hz.\n', W0, T_END, T_END);
fprintf(fid, 'speed_mph,ambient_c,rain,payload_kg,preheated,aero_w,rolling_w,drivetrain_w,hvac_w,aux_w,total_w,mi_per_kwh\n');
for k = 1:size(results,1)
    fprintf(fid, '%d,%d,false,81,false,%.2f,%.2f,%.2f,0.00,%.2f,%.2f,%.4f\n', ...
        results(k,1), results(k,2), results(k,3), results(k,4), ...
        results(k,5), results(k,7), results(k,8), results(k,9));
end
fclose(fid);

save(fullfile(here, 'honestrange_grid_export_v26.mat'), 'results', ...
    'speeds_mph', 'temps_c', 'T_RAMP', 'T_END', 'W0');

fprintf('\nDone. CSV: %s\n', out_csv);
fprintf('Next: copy to honestrange/fixtures/simulink/, update that README''s\n');
fprintf('provenance + the fixture harness (HVAC-excluded comparison), npm test,\n');
fprintf('and only then let /methodology state the grid figure CI produces.\n');
