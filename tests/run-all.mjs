// Runs every test one after the other; fails if any of them fails.
import { spawnSync } from 'node:child_process';
const tests = ['t1_6', 't5', 't9_12', 't14_16', 't_round', 't_dual_margins', 't_stall', 't_reconnect', 't_rename', 't_029', 't_tab', 't_dictation', 't_updates', 't_ios', 't_tablet_zoom', 't_speed', 't_parenthetical', 't_locations', 't_cue_case', 't_lang', 't_phone', 't_share', 't_times', 't_completion_stay', 't_zoom_geometry', 't_paper_theme', 't_chat_drag', 't_share_refused'];
const failed = [];
tests.push('t_share_invite', 't_file_tabs', 't_share_speed', 't_cue_extension', 't_capital_punctuation', 't_view_filter');
tests.push('t_recovery_space', 't_view_filter_en', 't_view_filter_panel', 't_view_filter_export', 't_guillemets', 't_locked_pages', 't_toolbar_fit');
tests.push('t_share_latency');
tests.push('t_drive', 't_drive_share');
tests.push('t_comments', 't_layout_046', 't_completion_tab', 't_bare_cue', 't_revision_mode', 't_menus_export');
tests.push('t_deleted_blank', 't_view_filter_marked', 't_file_relink', 't_share_marks', 't_touch_marks');
tests.push('t_heading_page_end');
tests.push('t_guide', 't_manual', 't_skill');
// The English texts inside index.html must match i18n/en-*.json.
const i18n = spawnSync(process.execPath, ['../i18n/build.mjs', '--check'], { cwd: import.meta.dirname, stdio: 'inherit' });
if (i18n.status !== 0) failed.push('traduzioni');
for (const name of tests) {
  console.log(`\n== ${name}`);
  const run = spawnSync(process.execPath, [`${name}.mjs`], { cwd: import.meta.dirname, stdio: 'inherit', timeout: 600000 });
  if (run.status !== 0) failed.push(name);
}
console.log(failed.length ? `\nFalliti: ${failed.join(', ')}` : `\nTutti i ${tests.length} gruppi di prove sono passati.`);
process.exitCode = failed.length ? 1 : 0;
