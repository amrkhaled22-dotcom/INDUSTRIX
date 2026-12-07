const SHEET = "Tasks";
const HEAD = ["id", "title", "desc", "status", "owner", "date", "image", "step"];

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const s = ss.getSheetByName(SHEET) || ss.insertSheet(SHEET);
  const cur = s.getLastRow() ? s.getRange(1, 1, 1, HEAD.length).getValues()[0] : [];
  if (cur.join() !== HEAD.join()) s.getRange(1, 1, 1, HEAD.length).setValues([HEAD]);
  s.getRange("F:F").setNumberFormat("@"); // keep dates as plain text
  return s;
}
function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function find_(s, id) {
  const ids = s.getRange(1, 1, s.getLastRow(), 1).getValues().flat().map(String);
  const i = ids.indexOf(String(id));
  return i > 0 ? i + 1 : 0; // row number (row 1 is the header)
}
function upload_(dataUrl, name) {
  const it = DriveApp.getFoldersByName("INDUSTRIX Images");
  const folder = it.hasNext() ? it.next() : DriveApp.createFolder("INDUSTRIX Images");
  const blob = Utilities.newBlob(Utilities.base64Decode(dataUrl.split(",")[1]), "image/jpeg", (name || "img") + ".jpg");
  const file = folder.createFile(blob);
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  return "https://lh3.googleusercontent.com/d/" + file.getId();
}
function row_(t, image) {
  return [t.id, t.title, t.desc || "", t.status || "todo", t.owner || "", t.date || "", image, Number(t.step) || ""];
}

// Public read (the public page uses this)
function doGet() {
  const v = sheet_().getDataRange().getValues();
  const h = v.shift();
  const tasks = v.filter(r => r[0] !== "").map(r => Object.fromEntries(h.map((k, i) => [k, r[i] instanceof Date ? Utilities.formatDate(r[i], "Africa/Cairo", "yyyy-MM-dd") : r[i]])));
  return out_({ ok: true, tasks });
}

// Write (needs the admin password)
function doPost(e) {
  try {
    const b = JSON.parse(e.postData.contents);
    const real = PropertiesService.getScriptProperties().getProperty("ADMIN_PASSWORD");
    if (!real || b.password !== real) return out_({ ok: false, error: "Wrong password" });
    if (b.action === "check") return out_({ ok: true });
    const s = sheet_();

    if (b.action === "delete") {
      const r = find_(s, b.id);
      if (r) s.deleteRow(r);
      return out_({ ok: true });
    }

    if (b.action === "save") {
      const t = b.task;
      const added = (b.imageData || []).map((d, i) => upload_(d, t.title + "-" + (i + 1)));
      const image = [t.image || "", ...added].join("|").split("|").filter(Boolean).join("|");
      t.id = t.id || Utilities.getUuid();
      const r = find_(s, t.id);
      if (r) s.getRange(r, 1, 1, HEAD.length).setValues([row_(t, image)]);
      else s.appendRow(row_(t, image));
      return out_({ ok: true });
    }

    if (b.action === "import") { // starter tasks, skips ids that already exist
      const have = new Set(s.getRange(1, 1, s.getLastRow(), 1).getValues().flat().map(String));
      const rows = (b.tasks || []).filter(t => !have.has(String(t.id))).map(t => row_(t, t.image || ""));
      if (rows.length) s.getRange(s.getLastRow() + 1, 1, rows.length, HEAD.length).setValues(rows);
      return out_({ ok: true, added: rows.length, skipped: (b.tasks || []).length - rows.length });
    }

    return out_({ ok: false, error: "Unknown action" });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  }
}
