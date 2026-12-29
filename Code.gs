const SHEET = 'RSVP';

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(SHEET);
  if (!s) {
    s = ss.insertSheet(SHEET);
    s.appendRow(['Waktu', 'Nama', 'Kehadiran', 'Jumlah', 'Ucapan']);
  }
  return s;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

// cegah isian tamu dibaca sebagai rumus
function clean_(v, max) {
  v = String(v || '').trim().slice(0, max);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function doPost(e) {
  const p = e.parameter;
  const nama = clean_(p.nama, 80), ucapan = clean_(p.ucapan, 500);
  if (!nama || !ucapan || !['Hadir', 'Tidak Hadir'].includes(p.hadir)) return json_({ ok: false });
  const jumlah = p.hadir === 'Hadir' ? Math.min(5, Math.max(1, parseInt(p.jumlah, 10) || 1)) : 0;
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    sheet_().appendRow([new Date(), nama, p.hadir, jumlah, ucapan]);
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }
  return json_({ ok: true });
}

function doGet() {
  const rows = sheet_().getDataRange().getValues().slice(1);
  return json_(rows.reverse().slice(0, 100).map(r => ({ nama: r[1], ucapan: r[4] })));
}
