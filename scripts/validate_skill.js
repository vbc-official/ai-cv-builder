#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-cv-builder",
  "title": "AI CV Builder - Write tailored CVs and practice job interviews | Soạn CV theo vị trí và luyện phỏng vấn",
  "description": "Write tailored CVs and practice job interviews. Soạn CV theo vị trí và luyện phỏng vấn. Target: Job Seekers / Người tìm việc.",
  "prompts": [
    "Viết mới hoặc chỉnh sửa CV dựa trên kinh nghiệm thô và một JD cụ thể",
    "Tối ưu CV để tăng tỷ lệ khớp từ khóa ATS (Applicant Tracking System) mà vẫn tự nhiên với nhà tuyển dụng",
    "Viết lại các đầu việc mô tả chung chung thành gạch đầu dòng thành tích theo công thức STAR hoặc Google XYZ"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

function printPrompts() {
  SKILL_SPEC.prompts.forEach((p, i) => console.log(`${i + 1}. ${p}`));
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
