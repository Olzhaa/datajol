// Runs SQL (sql.js) off the main thread, so a runaway query (a join without a condition, an endless
// recursive CTE) can be stopped by terminating the worker instead of freezing the page.
// Message in:  { id, op: 'run'|'check', dataset, dataSql?, code, solution?, after? }
//   dataSql is sent the first time a dataset is used and kept here.
// Message out: { type: 'ready' } | { type: 'fatal', error } | { id, type: 'loaded' } | { id, ...result }
importScripts(new URL('../vendor/sql-asm.js', self.location.href).href);
const data = {};
const ready = self.initSqlJs().then(SQL => { self.postMessage({ type: 'ready' }); return SQL; })
  .catch(err => { self.postMessage({ type: 'fatal', error: String(err && err.message || err) }); throw err; });

self.onmessage = async (e) => {
  const d = e.data, dbs = [];
  try {
    const SQL = await ready;
    if (d.dataSql != null) data[d.dataset] = d.dataSql;
    const fresh = () => { const db = new SQL.Database(); dbs.push(db); if (data[d.dataset]) db.exec(data[d.dataset]); return db; };
    const msg = err => String(err && err.message || err);
    if (d.op === 'run') {
      const db = fresh();
      self.postMessage({ id: d.id, type: 'loaded' });
      try { const results = db.exec(d.code); self.postMessage({ id: d.id, ok: true, results, changes: db.getRowsModified() }); }
      catch (err) { self.postMessage({ id: d.id, ok: false, error: msg(err) }); }
      return;
    }
    const userDb = fresh(), refDb = fresh();
    self.postMessage({ id: d.id, type: 'loaded' });
    let userRes;
    try { userRes = userDb.exec(d.code); } catch (err) { self.postMessage({ id: d.id, userError: msg(err) }); return; }
    const refRes = refDb.exec(d.solution);
    const out = { id: d.id, userRes, refRes };
    if (d.after) {
      try { out.mineAfter = userDb.exec(d.after); } catch (err) { self.postMessage({ id: d.id, userRes, afterError: msg(err) }); return; }
      out.refAfter = refDb.exec(d.after);
    }
    self.postMessage(out);
  } catch (err) {
    self.postMessage({ id: d.id, crash: String(err && err.message || err) });
  } finally { dbs.forEach(db => { try { db.close(); } catch (e) {} }); }
};
