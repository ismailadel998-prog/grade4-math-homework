/***** MATH KING – Leaderboard (Google Apps Script)
 1. Create a new Google Sheet called "Math King Division – Results".
 2. Extensions > Apps Script. Delete everything and paste this code. Save.
 3. Deploy > New deployment > Type: Web app
      Execute as: Me      Who has access: Anyone
 4. Copy the Web app URL (ends with /exec) and paste it into the Math King teacher page.
*****/
const SHEET = 'Results';
const HEAD = ['ID','Competition','Name','Class','Score','Correct','Answered','Accuracy %','Best streak','Stage','Rank','Left page','Status','Last update'];

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(SHEET);
  if (!s) { s = ss.insertSheet(SHEET); s.appendRow(HEAD); s.setFrozenRows(1); s.getRange(1,1,1,HEAD.length).setFontWeight('bold'); }
  return s;
}

function doPost(e) {
  const q = JSON.parse(e.postData.contents);
  if (q.action === 'board') return json_(board_(q.c));
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const p = JSON.parse(e.postData.contents);
    const s = sheet_();
    const key = p.comp + '||' + p.id;
    const row = [key, p.comp, p.name, p.cls, p.score, p.correct, p.answered, p.acc, p.best, p.stage, p.rank, p.leaves, p.finished, new Date()];
    const n = s.getLastRow() - 1;
    const ids = n > 0 ? s.getRange(2, 1, n, 1).getValues().map(r => r[0]) : [];
    const i = ids.indexOf(key);
    if (i > -1) s.getRange(i + 2, 1, 1, row.length).setValues([row]);
    else s.appendRow(row);
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput('ok');
}

function board_(c) {
  const comp = String(c || '').trim();
  const data = sheet_().getDataRange().getValues();
  data.shift();
  return data
    .filter(r => r[0] && (!comp || String(r[1]) === comp))
    .map(r => ({ comp:r[1], name:r[2], cls:r[3], score:r[4], correct:r[5], answered:r[6], acc:r[7], best:r[8],
                 stage:r[9], rank:r[10], leaves:r[11], status:r[12], ts: r[13] ? new Date(r[13]).getTime() : 0 }));
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  return json_(board_(e.parameter.c));
}
