/**
 * Google Apps Script webhook for EzPharm website requests.
 * Stores every submission as a new row in the active Google Sheet.
 */

const SHEET_NAME = 'Requests';
const HEADERS = [
  'Timestamp (IST)',
  'Pharmacy / Store Name',
  'Phone / WhatsApp',
  'City / District',
  'Pharmacy Type',
  'Notes / Design Ideas',
  'Source URL',
];

function sanitizeText(value) {
  const str = String(value == null ? '' : value).trim();
  // Prevent formula injection in Google Sheets (e.g. cells starting with =, +, -, @)
  if (/^[=+\-@\t\r]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sheet;
}

function doGet() {
  return jsonResponse({ ok: true, status: 'EzPharm webhook is active.' });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(raw);

    const pharmacyName = sanitizeText(data.pharmacyName);
    const ownerPhone = String(data.ownerPhone == null ? '' : data.ownerPhone).trim();

    if (!pharmacyName || !ownerPhone) {
      return jsonResponse({ ok: false, error: 'Pharmacy name and phone number are required.' });
    }

    const sheet = getOrCreateSheet();
    const formattedDate = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm:ss');

    const nextRow = sheet.getLastRow() + 1;
    sheet.getRange(nextRow, 1, 1, HEADERS.length).setValues([
      [
        formattedDate,
        pharmacyName,
        '', // written below as plain text so "+91 ..." never parses as a formula
        sanitizeText(data.city),
        sanitizeText(data.pharmacyCategory),
        sanitizeText(data.notes),
        sanitizeText(data.source),
      ],
    ]);

    const phoneCell = sheet.getRange(nextRow, 3);
    phoneCell.setNumberFormat('@');
    phoneCell.setValue(/^[=+\-@\t\r]/.test(ownerPhone) && !/^\+[\d\s\-()]+$/.test(ownerPhone)
      ? "'" + ownerPhone
      : ownerPhone);

    return jsonResponse({ ok: true, row: nextRow });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err && err.message ? err.message : err) });
  } finally {
    lock.releaseLock();
  }
}
