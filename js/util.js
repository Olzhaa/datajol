// Small helpers shared by the UI scripts (app.js, lesson.js, game.js).
window.DJ = window.DJ || {};
DJ.util = {
  $: (s, r = document) => r.querySelector(s),
  $$: (s, r = document) => Array.from(r.querySelectorAll(s)),
  esc: s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
  // localStorage throws in some private modes and when full; reads then return null and writes are skipped.
  lsGet: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
  lsSet: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} },
};
// One CSV cell. Text that a spreadsheet would run as a formula (a learner can name themselves =HYPERLINK(...))
// gets a leading apostrophe, so Excel and Google Sheets show it as plain text.
// A typed numeric answer → the numbers it can mean, or [] when it is not a number ("12abc" is not 12).
// Spaces, % and ₸ are ignored. "2,5" is 2.5; "1,234" can be 1.234 or 1234; "1,234,567" and "1,234.5" use commas as thousands.
DJ.numAnswer = str => {
  const t = String(str == null ? '' : str).replace(/[\s\u00a0%₸]/g, '').replace(/^\+/, '').replace(/\u2212/g, '-');
  const num = x => /^-?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(x) ? [Number(x)] : [];
  if (!t.includes(',')) return num(t);
  const thousands = /^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(t) ? num(t.replace(/,/g, '')) : [];
  const decimal = (t.match(/,/g).length === 1 && !t.includes('.')) ? num(t.replace(',', '.')) : [];
  return decimal.concat(thousands);
};
DJ.csvCell = v => {
  let s = String(v == null ? '' : v);
  if (typeof v === 'string' && /^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return /[",\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
};
// content/practice/<course>.js: extra code tasks after each lesson, kept in lesson.practice (ids 'lesson#p0', 'lesson#p1', ...).
DJ.addPractice = (mid, map) => { const m = DJ.modules && DJ.modules[mid]; ((m && m.lessons) || []).forEach(l => { if (map[l.id]) l.practice = map[l.id]; }); };
