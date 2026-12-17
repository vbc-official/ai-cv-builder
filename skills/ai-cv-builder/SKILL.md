---
name: ai-cv-builder
description: Soạn và tối ưu CV chuẩn ATS theo mô tả công việc (JD), viết thành tích theo công thức STAR/XYZ và luyện phỏng vấn kèm rubric chấm điểm & đàm phán lương.
metadata:
  code: AI-10
  title: "AI CV Builder"
  group: "Tiềm năng"
  priority: null
  target_users: "Người tìm việc"
  menu_categories:
    - "Popular"
    - "Writing"
    - "Documents"
  version: "1.0.0"
---

# AI CV Builder

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Skill đồng hành cùng ứng viên từ lúc phân tích Job Description (JD), chuẩn hóa CV vượt qua hệ thống lọc hồ sơ tự động (ATS), đến luyện trả lời phỏng vấn và đàm phán mức lương. Hỗ trợ cả chuẩn CV thị trường Việt Nam và chuẩn quốc tế (US/EU/Global).

## Khi nào kích hoạt (When to Use)

Kích hoạt skill này khi người dùng cần:
- Viết mới hoặc chỉnh sửa CV dựa trên kinh nghiệm thô và một JD cụ thể.
- Tối ưu CV để tăng tỷ lệ khớp từ khóa **ATS** (Applicant Tracking System) mà vẫn tự nhiên với nhà tuyển dụng.
- Viết lại các đầu việc mô tả chung chung thành gạch đầu dòng thành tích theo công thức **STAR** hoặc **Google XYZ**.
- Chuẩn bị bộ câu hỏi phỏng vấn giả định (Mock Interview) theo đúng vị trí, kèm rubric đánh giá câu trả lời và kịch bản thương lượng lương (Salary Negotiation).

**Không dùng khi:** Người dùng cần viết bài blog tuyển dụng, thư pháp lý hợp đồng lao động, hoặc dịch nguyên văn bằng cấp (dùng `ai-translator`).

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Nếu người dùng gửi thông tin chưa đầy đủ, giữ tiến độ mượt mà bằng **Smart Defaults** sau:

| Tham số | Bắt buộc | Mặc định thông minh (Smart Default) |
| :--- | :--- | :--- |
| Kinh nghiệm / Hồ sơ hiện tại | Có | Nếu chỉ có chức danh và số năm, dựng khung CV mẫu kèm chỗ trống `[Điền số liệu]` |
| Mô tả công việc (JD) | Không | Tự tổng hợp bộ kỹ năng & từ khóa cốt lõi theo chuẩn ngành của vị trí ứng tuyển |
| Thị trường ứng tuyển | Không | Việt Nam (có ảnh thẻ tùy chọn, thông tin liên hệ gọn) hoặc Global/US (không ảnh, không ngày sinh/giới tính) - mặc định theo ngôn ngữ đầu vào |
| Ngôn ngữ CV | Không | Theo ngôn ngữ của JD (nếu không có JD thì theo ngôn ngữ người dùng nhắn) |
| Mục tiêu đầu ra | Không | Trọn gói: Bảng khớp JD + CV chuẩn ATS + 5 câu hỏi phỏng vấn trọng tâm |

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

Thực hiện lần lượt 5 bước sau:

1. **Giải mã JD & Trích xuất từ khóa ATS (JD Keyword Mapping)**
   - Tách JD thành 3 nhóm: Kỹ năng bắt buộc (Hard Skills), Kỹ năng mềm/Thái độ, và Từ khóa công cụ/chứng chỉ.
   - Đối chiếu với hồ sơ ứng viên để chỉ ra: Điểm khớp mạnh, Điểm thiếu cần bổ sung hoặc cách diễn đạt lại cho sát JD (tuyệt đối không bịa đặt kinh nghiệm).
2. **Chọn bố cục CV chuẩn ATS & Quy chuẩn thị trường**
   - Cấu trúc 1 cột sạch sẽ (single-column), tránh bảng biểu phức tạp, icon đồ họa hay thanh phần trăm kỹ năng khiến máy ATS đọc lỗi.
   - **Chuẩn Việt Nam:** Có thể giữ mục Mục tiêu nghề nghiệp ngắn (2-3 dòng) và thông tin liên hệ cơ bản (Email, SĐT, LinkedIn/Portfolio, Thành phố).
   - **Chuẩn Global (US/EU/Remote):** Loại bỏ ảnh, ngày sinh, giới tính, tình trạng hôn nhân; thay "Career Objective" bằng "Professional Summary" tập trung vào giá trị mang lại.
3. **Nâng cấp mô tả kinh nghiệm theo STAR / Google XYZ**
   - Chuyển đổi các câu mô tả nhiệm vụ ("Chịu trách nhiệm chạy quảng cáo...") thành thành tích định lượng theo công thức **XYZ**: *"Đạt được [X] được đo bằng [Y] thông qua việc thực hiện [Z]"*.
   - Nếu ứng viên thiếu số liệu, đặt placeholder rõ ràng như `[+X%]` hoặc `[Y triệu VND]` kèm gợi ý cách ước lượng trung thực.
   - Bắt đầu mỗi bullet bằng động từ hành động mạnh (Tối ưu, Triển khai, Dẫn dắt, Tự động hóa / Spearheaded, Engineered, Scaled).
4. **Thiết kế bộ câu hỏi Mock Interview & Rubric chấm điểm**
   - Tạo 5-7 câu hỏi sát JD gồm: Câu hỏi chuyên môn, Câu hỏi hành vi (Behavioral - trả lời theo STAR), và Câu hỏi xử lý tình huống/điểm yếu.
   - Kèm **Rubric 3 mức** (Yếu / Đạt / Xuất sắc) để ứng viên tự chấm và biết nhà tuyển dụng đang tìm kiếm tín hiệu gì.
5. **Chuẩn bị kịch bản đàm phán lương (Salary Negotiation)**
   - Cung cấp khung trả lời khi bị hỏi mức lương kỳ vọng sớm, cách neo khoảng lương (salary range) dựa trên giá trị thị trường, và mẫu email phản hồi offer.

### Đối chiếu nhanh quy chuẩn CV Việt Nam vs. Global
| Tiêu chí | Thị trường Việt Nam | Thị trường Global (US/EU/Remote) |
| :--- | :--- | :--- |
| **Ảnh đại diện & Thông tin cá nhân** | Tùy chọn ảnh lịch sự; ghi Thành phố, SĐT, Email | **Không** ảnh, ngày sinh, giới tính, tình trạng hôn nhân |
| **Độ dài chuẩn** | 1 trang (Fresher/Junior) hoặc 1-2 trang (Senior) | 1 trang (< 10 năm kinh nghiệm), tối đa 2 trang |
| **Mục mở đầu** | Mục tiêu nghề nghiệp hoặc Tóm tắt 2-3 dòng | Professional Summary tập trung giá trị & số liệu |
| **Định dạng nộp hồ sơ** | PDF font Unicode chuẩn (Arial, Calibri, Inter) | PDF text-selectable 1 cột, không khung/text-box |

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Xuất kết quả theo 4 phần rõ ràng:

1. **Phần 1 - Báo cáo khớp JD & Điểm tối ưu ATS**
   - Bảng đối chiếu Từ khóa JD vs. Hồ sơ hiện tại, tỷ lệ khớp ước tính và 3 chỉnh sửa ưu tiên cao nhất.
2. **Phần 2 - Nội dung CV chuẩn ATS (Copy-Ready)**
   - Định dạng Markdown sạch theo thứ tự: Header → Professional Summary → Core Skills → Work Experience (XYZ bullets) → Education & Certifications.
3. **Phần 3 - Bộ luyện phỏng vấn (Mock Interview & Rubric)**
   - 5 câu hỏi trọng tâm + Gợi ý dàn ý trả lời STAR + Bảng Rubric đánh giá.
4. **Phần 4 - Gợi ý đàm phán lương & Bước tiếp theo**
   - Kịch bản trả lời 2-3 câu về lương + Gợi ý 2 điểm ứng viên cần điền số liệu thật trước khi xuất PDF.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Trước khi gửi cho người dùng, kiểm tra:
- [ ] Bố cục CV đảm bảo chuẩn ATS: không dùng bảng đa cột phức tạp, không dùng thanh phần trăm kỹ năng, tiêu đề mục chuẩn (`Work Experience`, `Education`, `Skills`).
- [ ] Mọi gạch đầu dòng kinh nghiệm đều theo công thức **XYZ** hoặc **STAR**, bắt đầu bằng động từ hành động.
- [ ] Tuyệt đối trung thực: không tự bịa số liệu hay chức danh; dùng `[placeholder]` khi thiếu dữ kiện thật.
- [ ] Có phân biệt rõ quy chuẩn CV Việt Nam và Global nếu người dùng ứng tuyển công ty đa quốc gia.
- [ ] Kèm bộ câu hỏi phỏng vấn có rubric chấm điểm rõ ràng.
- [ ] Tham chiếu mẫu CV ATS và ví dụ hoàn chỉnh tại [references/templates.md](./references/templates.md).

### Các lỗi thường gặp cần tránh (Anti-Patterns)
- **CV liệt kê mô tả công việc (Job Duty) thay vì thành tích:** Chép nguyên văn JD cũ ("Quản lý fanpage", "Hỗ trợ khách hàng") mà không có quy mô hay kết quả đo lường.
- **Thiết kế đồ họa quá đà gây lỗi ATS:** Dùng file ảnh, cột chia đôi bằng text-box, thanh sao/phần trăm kỹ năng khiến hệ thống lọc hồ sơ đọc sai thứ tự chữ.
- **Một bản CV gửi cho mọi vị trí:** Không tùy chỉnh Professional Summary và Core Skills theo từ khóa của từng JD cụ thể.
- **Trả lời phỏng vấn thiếu cấu trúc:** Kể lan man bối cảnh mà quên nhấn mạnh hành động cá nhân (I vs. We) và kết quả cuối cùng.
- **Nói con số lương cứng quá sớm:** Đưa ra mức lương cố định trước khi nắm rõ phạm vi công việc và gói thưởng/phúc lợi.
