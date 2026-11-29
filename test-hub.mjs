// Minimal checks for the hub (node test-hub.mjs)
import { readFileSync, existsSync } from "node:fs";
let fail = 0;
const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) fail++; };
const idx = readFileSync(new URL("./index.html", import.meta.url), "utf8");
const imp = readFileSync(new URL("./impressum.html", import.meta.url), "utf8");
const ds = readFileSync(new URL("./datenschutz.html", import.meta.url), "utf8");
ok(idx.startsWith("<!DOCTYPE html>"), "index has doctype");
ok(/href="impressum\.html"/.test(idx) && /href="datenschutz\.html"/.test(idx), "footer links Impressum + Datenschutz");
ok(!/fonts\.googleapis|googletagmanager|google-analytics|<script[^>]+src=/i.test(idx + imp + ds), "no external fonts, trackers or scripts");
ok(/§ 5 DDG/.test(imp) && /§ 19 UStG/.test(imp), "Impressum cites § 5 DDG and § 19 UStG");
ok(/GitHub/.test(ds) && /Art\. 15/.test(ds), "Datenschutz covers hosting + rights");
ok(existsSync(new URL("./CNAME", import.meta.url)) && readFileSync(new URL("./CNAME", import.meta.url), "utf8").trim() === "hanni.hannis-deutschland.de", "CNAME = hanni.hannis-deutschland.de");
// every lang block has both ko and de
const ko = (idx.match(/class="ko"/g) || []).length, de = (idx.match(/class="de"/g) || []).length;
ok(ko === de, `ko/de spans balanced (${ko}/${de})`);
// inline script runs: simulate tag logic
const m = idx.match(/function withTag\(u\)\{([\s\S]*?)\n  \}/);
ok(!!m, "withTag present");
const withTag = (tag, u) => { const HUB = { amazonTag: tag }; return new Function("HUB", "u", m[1])(HUB, u); };
ok(withTag("", "https://www.amazon.de/dp/X") === "https://www.amazon.de/dp/X", "no tag → link unchanged");
ok(withTag("hanni-21", "https://www.amazon.de/dp/X") === "https://www.amazon.de/dp/X?tag=hanni-21", "tag appended with ?");
ok(withTag("hanni-21", "https://www.amazon.de/s?k=a") === "https://www.amazon.de/s?k=a&tag=hanni-21", "tag appended with &");
ok(withTag("hanni-21", "https://www.hannis-deutschland.de/") === "https://www.hannis-deutschland.de/", "non-Amazon untouched");
console.log(fail ? `\n${fail} failed` : "\nall passed");
process.exit(fail ? 1 : 0);
