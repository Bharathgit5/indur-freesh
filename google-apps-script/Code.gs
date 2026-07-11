/**
 * OPTIONAL HELPER: Sample Google Apps Script backend.
 *
 * Setup:
 * 1. Go to https://script.google.com and create a new project.
 * 2. Delete the default code and paste this in.
 * 3. Create a Google Sheet and copy its ID from the URL
 *    (the long string between /d/ and /edit).
 * 4. Paste that ID below in SHEET_ID.
 * 5. Click Deploy > New deployment > select type "Web app".
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 6. Copy the resulting Web app URL and paste it into
 *    GOOGLE_SCRIPT_URL in src/components/OrderForm.jsx.
 */

const SHEET_ID = 'PASTE_YOUR_GOOGLE_SHEET_ID_HERE'
const SHEET_NAME = 'Orders'

function doPost(e) {
  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME)
    || SpreadsheetApp.openById(SHEET_ID).insertSheet(SHEET_NAME)

  const data = JSON.parse(e.postData.contents)

  // Add header row once, if the sheet is empty.
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Timestamp', 'Name', 'Phone', 'Address', 'Items', 'Total'])
  }

  const itemsSummary = data.items
    .map((item) => `${item.name} x${item.qty} (${item.unit}) - ₹${item.lineTotal}`)
    .join(', ')

  sheet.appendRow([
    data.timestamp,
    data.name,
    data.phone,
    data.address,
    itemsSummary,
    data.total,
  ])

  return ContentService
    .createTextOutput(JSON.stringify({ status: 'success' }))
    .setMimeType(ContentService.MimeType.JSON)
}
