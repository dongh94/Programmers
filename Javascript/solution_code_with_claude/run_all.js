// 모든 풀이 파일의 테스트를 한 번에 실행
// 사용법: node run_all.js            → 전체
//         node run_all.js 08_stack   → 폴더 이름에 "08_stack" 이 들어간 것만
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const filter = process.argv[2] || "";
const root = __dirname;
const failed = [];
let total = 0;

const folders = fs
    .readdirSync(root, { withFileTypes: true })
    .filter(d => d.isDirectory() && d.name.includes(filter))
    .map(d => d.name)
    .sort();

for (const folder of folders) {
    const files = fs.readdirSync(path.join(root, folder)).filter(f => f.endsWith(".js")).sort();
    for (const file of files) {
        total++;
        const rel = path.join(folder, file);
        const r = spawnSync(process.execPath, [path.join(root, rel)], { encoding: "utf8" });
        const summary = (r.stdout.trim().split("\n").pop() || "").trim();
        const ok = r.status === 0 && summary.endsWith("통과");
        if (!ok) failed.push({ rel, out: r.stdout + r.stderr });
        console.log(`${ok ? "✅" : "❌"} ${rel}  ${summary}`);
    }
}

console.log(`\n${total - failed.length}/${total} 파일 통과`);
for (const f of failed) console.log(`\n--- ${f.rel} ---\n${f.out}`);
if (failed.length) process.exitCode = 1;
