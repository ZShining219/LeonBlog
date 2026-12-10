// 交互与转场自检：用 Chrome DevTools Protocol 驱动 dev 服务器上的页面——
// 首页入场、名字光照、磁吸按钮、卡片光斑、卡片→详情变形、返回、筛选重排、日夜切换、文章行。
// 在转场中途截图，并收集控制台错误和异常。
//
// 用法（先 npm run dev）：node scripts/ui-check.mjs <输出目录>
// 输出目录里是按步骤编号的截图和 console.txt；console.txt 除步骤标记外应为空。
// 默认模拟鼠标（精确指针 + 悬停），这样指针相关效果才会启用。
import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";

const OUT = process.argv[2] ?? "ui-check-output";
const BASE = process.env.BASE ?? "http://127.0.0.1:4317";
const PORT = 9333;
const FINE_POINTER = "--blink-settings=primaryPointerType=4,primaryHoverType=2,availablePointerTypes=4,availableHoverTypes=2";
mkdirSync(OUT, { recursive: true });

const chrome = spawn("google-chrome", [
  "--headless=new", "--no-sandbox", "--hide-scrollbars", `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${OUT}/profile`, FINE_POINTER, "about:blank",
], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let ws;
for (let i = 0; i < 50; i++) {
  try {
    const v = await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json();
    ws = new WebSocket(v.webSocketDebuggerUrl);
    break;
  } catch { await sleep(200); }
}
await new Promise((r) => ws.addEventListener("open", r));
let id = 0;
const pending = new Map();
const logs = [];
let sessionId;
ws.addEventListener("message", (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); return; }
  if (m.method === "Runtime.exceptionThrown") logs.push("EXCEPTION " + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
  if (m.method === "Runtime.consoleAPICalled" && ["error", "warning", "warn"].includes(m.params.type))
    logs.push(m.params.type.toUpperCase() + " " + m.params.args.map((a) => a.value ?? a.description).join(" "));
  if (m.method === "Log.entryAdded" && ["error", "warning"].includes(m.params.entry.level)) logs.push("LOG " + m.params.entry.text);
});
const send = (method, params = {}, sid = sessionId) => new Promise((resolve) => {
  const msg = { id: ++id, method, params };
  if (sid) msg.sessionId = sid;
  pending.set(msg.id, (m) => resolve(m.result ?? m));
  ws.send(JSON.stringify(msg));
});

const { targetId } = await send("Target.createTarget", { url: "about:blank" }, null);
({ sessionId } = await send("Target.attachToTarget", { targetId, flatten: true }, null));
await send("Page.enable"); await send("Runtime.enable"); await send("Log.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await send("Emulation.setEmulatedMedia", { features: [{ name: "hover", value: "hover" }, { name: "pointer", value: "fine" }] });

const shot = async (name) => {
  const { data } = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(`${OUT}/${name}.png`, Buffer.from(data, "base64"));
};
const evaluate = async (expr) => (await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true })).result?.value;
const center = (sel) => evaluate(`(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return [r.left + r.width/2, r.top + r.height/2]; })()`);
const move = async (x, y) => send("Input.dispatchMouseEvent", { type: "mouseMoved", x, y });
const click = async (x, y) => {
  await move(x, y);
  await send("Input.dispatchMouseEvent", { type: "mousePressed", x, y, button: "left", clickCount: 1 });
  await send("Input.dispatchMouseEvent", { type: "mouseReleased", x, y, button: "left", clickCount: 1 });
};
const step = (s) => logs.push(`--- ${s}`);

step("home load");
await send("Page.navigate", { url: BASE + "/" });
await sleep(350); await shot("01-home-entering");
await sleep(2200); await shot("02-home-loaded");
console.log("hover/pointer media:", await evaluate(`[matchMedia("(hover: hover) and (pointer: fine)").matches, document.documentElement.className]`));

step("hero light");
const [hx, hy] = await center(".hero-name");
await move(hx - 60, hy); await sleep(80); await move(hx - 20, hy + 5); await sleep(800);
await shot("03-hero-lit");

step("magnetic");
const [mx, my] = await center(".magnetic");
await move(mx + 40, my + 10); await sleep(60); await move(mx + 45, my + 12); await sleep(500);
console.log("magnetic vars:", await evaluate(`[getComputedStyle(document.querySelector('.magnetic')).getPropertyValue('--mag-x'), getComputedStyle(document.querySelector('.magnetic')).transform]`));
await shot("03b-magnetic");
step("hover first card");
await evaluate(`window.scrollTo(0, 420)`); await sleep(400);
const [cx, cy] = await center(".work-card-media");
await move(cx - 40, cy - 30); await sleep(60); await move(cx + 30, cy - 10); await sleep(700);
await shot("04-card-hover");
console.log("card vars:", await evaluate(`[getComputedStyle(document.querySelector('.work-card-media')).getPropertyValue('--mx'), document.querySelectorAll('[data-in]').length, document.querySelectorAll('[data-reveal]').length]`));

step("click card -> detail (morph)");
await click(cx, cy);
await sleep(160); await shot("05-morph-mid");
await sleep(260); await shot("06-morph-late");
await sleep(1200); await shot("07-detail");
console.log("detail url:", await evaluate("location.pathname"));

step("back link -> work list");
const [bx, by] = await center(".back-link");
await click(bx, by);
await sleep(220); await shot("08-back-mid");
await sleep(1200); await shot("09-work-list");
console.log("after back:", await evaluate("location.pathname"));

step("filter 实验");
const btn = await evaluate(`(() => { const b = [...document.querySelectorAll('.segmented button')].find(x => x.textContent === '实验'); const r = b.getBoundingClientRect(); return [r.left + r.width/2, r.top + r.height/2]; })()`);
await click(btn[0], btn[1]);
await sleep(180); await shot("10-filter-mid");
await sleep(900); await shot("11-filter-done");
console.log("cards shown:", await evaluate(`document.querySelectorAll('.work-card').length`));

step("theme toggle");
const [tx, ty] = await center(".theme-toggle");
await click(tx, ty);
await sleep(260); await shot("12-theme-mid");
await sleep(900); await shot("13-theme-dark");
console.log("theme:", await evaluate("document.documentElement.dataset.theme"));

step("article via home");
await send("Page.navigate", { url: BASE + "/journal/" }); await sleep(1500);
const [ax, ay] = await center(".article-row");
await move(ax, ay); await sleep(700); await shot("14-row-hover");
await click(ax, ay); await sleep(200); await shot("15-article-mid"); await sleep(1200); await shot("16-article");
await evaluate("window.scrollTo(0, 300)"); await sleep(300); await shot("17-article-scrolled");

writeFileSync(`${OUT}/console.txt`, logs.join("\n") + "\n");
console.log(logs.join("\n"));
await send("Browser.close", {}, null).catch(() => {});
chrome.kill();
process.exit(0);
