"use strict";

const { createHash } = require("node:crypto");
const { execFileSync } = require("node:child_process");
const { readFileSync, readdirSync } = require("node:fs");
const { join, resolve } = require("node:path");

const root = resolve(process.argv[2]);
const patterns = {
  파일변경: /\b(?:DeleteFile|DeleteFolder|WriteAll\w+|File\.(?:Delete|Move|Copy)|Directory\.Delete|SaveAs|SaveCopyAs|WriteDataToFile)\b/i,
  호출및전송: /\b(?:HttpClient|WebClient|WebRequest|Process\.Start|Shell\s*\(|Outlook\.Application|SmtpClient)\b/i,
  외부코드및COM: /\b(?:AddReference|AddVbFile|CreateObject|GetObject|RunExternalRule(?:WithArguments)?)\b/i,
  모델상태: /\b(?:ModelStates|IsModelStateFactory|ActiveModelState|CurrentPrimaryModelStateString)\b/i
};
const previous = new Set();
const results = [];
for (const dir of readdirSync(root, { withFileTypes: true }).filter((entry) => entry.isDirectory())) {
  const meta = JSON.parse(readFileSync(join(root, dir.name + ".json"), "utf8"));
  const path = join(root, dir.name).replaceAll("\\", "/");
  const git = (...args) => execFileSync("git", ["-c", "safe.directory=" + path, "-C", path, ...args], { encoding: "utf8" });
  const tracked = git("ls-files", "-z").split("\0").filter(Boolean);
  const files = tracked.filter((name) => /\.(?:vb|ilogicvb|ivb|txt|bas|cls)$/i.test(name) && !/(^|\/)(?:LICENSE|COPYING|UNLICENSE)/i.test(name));
  const summary = {
    repo: meta.full_name, ref: git("rev-parse", "HEAD").trim(), branch: meta.default_branch,
    license: meta.license?.spdx_id ?? null, candidates: files.length, binary: 0, repeats: 0,
    flags: Object.fromEntries(Object.keys(patterns).map((flag) => [flag, 0]))
  };
  for (const name of files) {
    const content = readFileSync(join(path, name));
    let code = content.subarray(0, 2).equals(Buffer.from([0xff, 0xfe])) ? content.toString("utf16le")
      : content.subarray(0, 2).equals(Buffer.from([0xfe, 0xff])) ? new TextDecoder("utf-16be").decode(content)
        : content.toString("utf8");
    if (code.includes("\0") || /\.ivb$/i.test(name)) { summary.binary++; continue; }
    code = code.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n").trim();
    const hash = createHash("sha256").update(code).digest("hex");
    if (previous.has(hash)) summary.repeats++;
    previous.add(hash);
    for (const [flag, pattern] of Object.entries(patterns)) {
      if (pattern.test(code)) summary.flags[flag]++;
    }
  }
  results.push(summary);
}
process.stdout.write(JSON.stringify(results, null, 2) + "\n");
