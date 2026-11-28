# Hướng Dẫn Nộp Bài Dự Thi Cho Chris

**Cuộc thi:** Open Agentic Web Challenge (Cognizant)  
**Giải thưởng tiền mặt:** $5,000 USD (Giải Nhất), $3,000 USD (Giải Nhì), $2,000 USD (Giải Ba)  
**Hạn chót nộp bài:** 11/01/2027  
**Cổng nộp bài chính thức:** `https://cognizant-agenticweb.devpost.com`

---

## Điểm Nâng Cấp Chiến Lược Để Tranh Top 3 Giải Davos

1. **Liên kết liên trang thực tế giữa 2 Website Open Agentic Web:** Website #1 (`Media Agency OS 3D`) gọi chéo trực tiếp sang Website #2 (`AKauto Saigon SME Portal`) qua thẻ xác nhận **Consent Card** để lấy dữ liệu thật (khuyến mãi phim 3M, combo nội soi dàn lạnh 990k và lịch trống cầu nâng), sau đó bay camera 3D sang `BP1 Strategy` hoặc `BP3 Production` để giao nhiệm vụ chiến dịch.
2. **Câu chuyện Doanh nghiệp SME và Tác động Xã hội (Social Good):** Giải quyết bài toán thực tế của doanh nghiệp SME tại thị trường mới nổi như Việt Nam (`AKauto Saigon` tại 377 Tân Sơn và 34-36 Nguyễn Hữu Cảnh, TP.HCM), giúp vận hành studio AI 7 phòng ban với chi phí máy chủ **$0/tháng** thay vì khóa chặt vào các gói SaaS tốn $2,000/tháng.

---

## Cam Kết Bảo Mật Tài Khoản

Chris **không bao giờ** cần gửi số tài khoản ngân hàng, mật khẩu GitHub, mật khẩu Devpost hay khóa API cá nhân vào khung chat. Toàn bộ thao tác đăng nhập, xác minh danh tính và liên kết tài khoản nhận thưởng đều do Chris tự thực hiện trực tiếp trên trình duyệt cá nhân. Khi đạt giải, ban tổ chức Cognizant và Devpost sẽ chuyển tiền thưởng trực tiếp về tài khoản chính chủ của Chris.

---

## Quy Trình 4 Bước Hoàn Tất Nhanh Gọn

### Bước 1: Đưa Cả 2 Website Lên GitHub Pages Để Có Đường Dẫn HTTPS Thật

1. Đăng nhập GitHub cá nhân và tạo 2 kho lưu trữ ở chế độ **Public**:
   * Kho 1: `media-agency-os-agentic-web` (Website #1: Văn phòng 3D Media Agency OS).
   * Kho 2: `akauto-partner-site` (Website #2: AKauto Saigon SME Portal).
2. Bật **GitHub Pages** (`Settings` > `Pages` > `Deploy from a branch` > nhánh `main`, thư mục `/ (root)`) cho cả 2 kho lưu trữ. Sau khoảng 60 giây, Chris sẽ có 2 đường dẫn HTTPS công khai miễn phí:
   * Website #1: `https://<TEN_GITHUB_CUA_CHRIS>.github.io/media-agency-os-agentic-web/`
   * Website #2: `https://<TEN_GITHUB_CUA_CHRIS>.github.io/akauto-partner-site/`

### Bước 2: Cập Nhật Đường Dẫn Partner HTTPS Trước Khi Push Bản Cuối

Địa chỉ `http://127.0.0.1:3890` chỉ chạy trên máy cá nhân khi thử nghiệm cục bộ. Trước khi nộp bài, hãy thay `http://127.0.0.1:3890` bằng đường dẫn GitHub Pages HTTPS thật của Website #2 (`https://<TEN_GITHUB_CUA_CHRIS>.github.io/akauto-partner-site`) tại các vị trí sau trong thư mục `media-agency-os-agentic-web`:

1. `media_agency_os.hocon` và `media_agency_os.network.json`: đổi URL trong `tools` và `link_labels` thành `https://<TEN_GITHUB_CUA_CHRIS>.github.io/akauto-partner-site/akauto_portal` (lưu ý cập nhật tên tool trong hướng dẫn thành `akauto_partner_site_akauto_portal` nếu đặt dưới thư mục con).
2. `agent-manifest.json`, `.well-known/nsdeploy.json` và `.well-known/nsdeploy-agent.json`: đổi `allowed_peers` thành `["https://<TEN_GITHUB_CUA_CHRIS>.github.io"]` và cập nhật dòng ghi chú `peer_policy.note`.
3. `app.js` (mục `partnerPortal`) và `index.html` (nút pill `AKauto Partner Site`): đổi sang đường dẫn HTTPS thật của Website #2.

Sau đó đẩy mã nguồn lên GitHub:

```bash
cd /Users/nguyenminhanhkiet/.gemini/antigravity/scratch/media-agency-os/contest-win02-agentic-web/media-agency-os-agentic-web
git add .
git commit -m "Release: Media Agency OS 3D with Cross-Site Interoperability to AKauto Saigon SME Portal"
git push -u origin main
```

### Bước 3: Quay Video Demo 90 Giây Có Cảnh Gọi Chéo Consent Card

Quay màn hình ở độ phân giải 1080p theo đúng kịch bản 90 giây ở cuối file `DEVPOST_SUBMISSION.md`, đảm bảo có đủ 3 cảnh đắt giá nhất:

1. Toàn cảnh Văn phòng 3D Media Agency OS với 7 bàn làm việc AI, Survival HUD và nút `AKauto Partner Site` ở thanh trên cùng.
2. Cảnh bấm câu hỏi mẫu đầu tiên để hiện **Consent Card** gọi chéo sang **AKauto Saigon SME Portal**, bấm **Allow** và nhận dữ liệu khuyến mãi phim 3M, combo 990k cùng lịch trống cầu nâng.
3. Cảnh camera 3D tự động bay mượt tới bàn **BP1 Strategy** và giao nhiệm vụ chiến dịch mới ngay trên giao diện.

Tải video lên YouTube ở chế độ **Unlisted** hoặc **Public** rồi sao chép đường dẫn video.

### Bước 4: Nộp Bài Chính Chủ Trên Devpost

1. Truy cập `https://cognizant-agenticweb.devpost.com`, đăng nhập tài khoản Devpost cá nhân của Chris, bấm **Join Hackathon** rồi chọn **Start Project / Submit**.
2. Mở file `DEVPOST_SUBMISSION.md` trong cùng thư mục này, sao chép và dán từng mục tương ứng vào biểu mẫu Devpost:
   * **Project Name** và **Elevator Pitch** (dưới 200 ký tự).
   * **Project Story** (đã bổ sung sâu phần Cross-Site Interoperability và Social Good cho SME thị trường mới nổi).
   * **Built With:** nhập đủ 8 thẻ (`threejs`, `javascript`, `open-agentic-web`, `neuro-san`, `byok`, `html5`, `github-pages`, `ai-agents`).
3. Dán các đường dẫn công khai:
   * **GitHub Repository URL:** `https://github.com/<TEN_GITHUB_CUA_CHRIS>/media-agency-os-agentic-web`
   * **Try it out / Live Demo URL:** `https://<TEN_GITHUB_CUA_CHRIS>.github.io/media-agency-os-agentic-web/`
   * **Video Demo Link:** đường dẫn YouTube 90 giây từ Bước 3.
4. Rà soát lại toàn bộ thông tin, xác nhận điều khoản dự thi và bấm **Submit Project**.

---

## Danh Mục Kiểm Tra Nhanh Trước Khi Bấm Submit

* Cả 2 kho lưu trữ GitHub đều để chế độ **Public** và có sẵn file `LICENSE` (MIT).
* Đường dẫn GitHub Pages của Website #1 mở được trên trình duyệt ẩn danh và nút `AKauto Partner Site` dẫn sang Website #2 hoạt động bình thường.
* Khi thử câu hỏi mẫu đầu tiên với khóa API BYOK, **Consent Card** hiện ra rõ ràng trước khi gọi sang AKauto Saigon SME Portal.
* Video demo có thời lượng dưới 2 phút theo đúng thể lệ của Cognizant.
* Toàn bộ thao tác đăng nhập và nộp bài đều thực hiện bằng tài khoản chính chủ của Chris.
