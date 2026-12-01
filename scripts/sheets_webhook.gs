// Apps Script webhook: lets the dashboard write outreach Status back into the source Google Sheet.
// Deploy once: Extensions → Apps Script → paste this → Deploy → Web app (execute as Me, access: Anyone).
// Then set SHEETS_WEBHOOK_URL to the deployed URL when running app.py.
function doPost(e) {
  var body = JSON.parse(e.postData.contents);
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheets()[0];
  if (body.type === "list_status") {
    // find the person's row by LinkedIn or Name in column D or A, set Status (col E) to TRUE/FALSE
    var data = sheet.getDataRange().getValues();
    for (var i = 1; i < data.length; i++) {
      if (String(data[i][3]) === body.key || String(data[i][0]) === body.key) {
        sheet.getRange(i + 1, 5).setValue(body.sent);
        return ContentService.createTextOutput(JSON.stringify({ok: true, row: i + 1}));
      }
    }
    return ContentService.createTextOutput(JSON.stringify({ok: false, error: "not found"}));
  }
  return ContentService.createTextOutput(JSON.stringify({ok: false, error: "unknown type"}));
}
