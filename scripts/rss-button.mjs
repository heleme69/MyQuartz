// Thay nút "Reader mode" của plugin @quartz-community/reader-mode bằng
// một liên kết RSS (<a href=".../index.xml">). Chạy tự động sau `npm ci`
// qua script "postinstall". Chạy nhiều lần vẫn an toàn (idempotent).
// Nếu plugin đổi cấu trúc, script báo lỗi rõ ràng thay vì âm thầm bỏ qua.
import fs from "node:fs";

const DIR = "node_modules/@quartz-community/reader-mode/dist";
const FILES = [`${DIR}/index.js`, `${DIR}/components/index.js`];
const MARK = "/* rss-button-patched */";

function must(src, from, to, label) {
  const hit = from instanceof RegExp ? from.test(src) : src.includes(from);
  if (!hit) throw new Error(`rss-button: không tìm thấy "${label}" trong plugin (đã đổi phiên bản?)`);
  return src.replace(from, () => to);
}

for (const file of FILES) {
  if (!fs.existsSync(file)) continue; // một số bản chỉ có một trong hai file
  let s = fs.readFileSync(file, "utf8");
  if (s.includes(MARK)) continue;

  // 1. Tiêu đề / aria-label
  s = must(s,
    'const title = i18n(cfg?.locale ?? "en-US").components.readerMode.title;',
    `${MARK} const title = "RSS feed";`, "title");

  // 2. <button> -> <a href=".../index.xml">
  s = must(s,
    'jsx("button", { class: classNames(displayClass, "readermode"), "aria-label": title, children:',
    'jsx("a", { class: classNames(displayClass, "readermode"), href: cfg?.baseUrl ? `https://${cfg.baseUrl}/index.xml` : "index.xml", target: "_blank", rel: "noopener", "aria-label": title, children:',
    "button");

  // 3. Nét vẽ dày hơn cho icon dạng đường (stroke)
  s = must(s, '"stroke-width": "0.2"', '"stroke-width": "2"', "stroke-width");

  // 4. Icon sách -> icon RSS (hai cung + một chấm)
  s = must(s,
    /\/\* @__PURE__ \*\/ jsx\("g", \{ transform:[^\r\n]*/,
    '/* @__PURE__ */ jsx("path", { fill: "none", d: "M4 11a9 9 0 0 1 9 9" }),\n' +
    '        /* @__PURE__ */ jsx("path", { fill: "none", d: "M4 4a16 16 0 0 1 16 16" }),\n' +
    '        /* @__PURE__ */ jsx("circle", { cx: "5", cy: "19", r: "1" })',
    "icon");

  // 5. Bỏ script bật/tắt Reader mode (nếu không, bấm link vẫn đổi chế độ)
  s = must(s, /ReaderMode\.beforeDOMLoaded = readermode_inline_default;\r?\n?/, "", "script");

  fs.writeFileSync(file, s);
  console.log(`rss-button: đã vá ${file}`);
}
