# AI CV Builder

> **EN:** Write tailored CVs and practice job interviews | **VI:** Soạn CV theo vị trí và luyện phỏng vấn
> **Target Users / Đối tượng:** Job Seekers / Người tìm việc | **Group:** Tiềm năng | **Categories:** `Popular, Writing, Documents`

Write tailored CVs and practice job interviews. Soạn CV theo vị trí và luyện phỏng vấn.

---

## When to Use / Khi nào sử dụng

- Viết mới hoặc chỉnh sửa CV dựa trên kinh nghiệm thô và một JD cụ thể.
- Tối ưu CV để tăng tỷ lệ khớp từ khóa **ATS** (Applicant Tracking System) mà vẫn tự nhiên với nhà tuyển dụng.
- Viết lại các đầu việc mô tả chung chung thành gạch đầu dòng thành tích theo công thức **STAR** hoặc **Google XYZ**.
- Chuẩn bị bộ câu hỏi phỏng vấn giả định (Mock Interview) theo đúng vị trí, kèm rubric đánh giá câu trả lời và kịch bản thương lượng lương (Salary Negotiation).

## Workflow / Quy trình thực hiện

1. Đối chiếu nhanh quy chuẩn CV Việt Nam vs. Global

## Inside This Skill / Tài liệu bên trong

- [skills/ai-cv-builder/SKILL.md](./skills/ai-cv-builder/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-cv-builder/references/templates.md](./skills/ai-cv-builder/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-cv-builder.git
```

### Antigravity (Plugin)
Copy `ai-cv-builder/` into your plugins directory / Chép thư mục `ai-cv-builder/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-cv-builder\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-cv-builder/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-cv-builder/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-cv-builder/SKILL.md` and bilingual templates in `skills/ai-cv-builder/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Viết mới hoặc chỉnh sửa CV dựa trên kinh nghiệm thô và một JD cụ thể"*
- *"Tối ưu CV để tăng tỷ lệ khớp từ khóa ATS (Applicant Tracking System) mà vẫn tự nhiên với nhà tuyển dụng"*
- *"Viết lại các đầu việc mô tả chung chung thành gạch đầu dòng thành tích theo công thức STAR hoặc Google XYZ"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
