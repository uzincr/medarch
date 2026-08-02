import { BrowserWindow as e, app as t } from "electron";
import n from "path";
import { fileURLToPath as r } from "url";
import i from "better-sqlite3";
//#region electron/main.ts
var a = r(import.meta.url), o = n.dirname(a), s = null, c;
function l() {
	let e = n.join(t.getPath("userData"), "pos.db");
	c = new i(e), c.exec("\n    CREATE TABLE IF NOT EXISTS analogs (\n      id INTEGER PRIMARY KEY AUTOINCREMENT,\n      barcode TEXT,\n      brand TEXT,\n      inn TEXT,\n      price REAL\n    )\n  ");
}
function u() {
	s = new e({
		width: 1200,
		height: 800,
		webPreferences: {
			preload: n.join(o, "preload.mjs"),
			nodeIntegration: !1,
			contextIsolation: !0
		}
	}), process.env.VITE_DEV_SERVER_URL ? (s.loadURL(process.env.VITE_DEV_SERVER_URL), s.webContents.openDevTools()) : s.loadFile(n.join(o, "../dist/index.html"));
}
t.whenReady().then(() => {
	l(), u(), t.on("activate", () => {
		e.getAllWindows().length === 0 && u();
	});
}), t.on("window-all-closed", () => {
	process.platform !== "darwin" && t.quit();
});
//#endregion
export {};
