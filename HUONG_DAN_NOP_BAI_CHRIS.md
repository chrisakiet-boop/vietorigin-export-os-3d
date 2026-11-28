# Hướng Dẫn Nộp Bài Dự Thi Cho Chris

**Dự án:** VietOrigin Export OS 3D (Nền tảng AI Xuất Khẩu Trực Tiếp Cho Làng Nghề Truyền Thống và Nông Sản OCOP Việt Nam)  
**Cuộc thi:** Open Agentic Web Challenge (Cognizant)  
**Giải thưởng tiền mặt:** $5,000 USD (Giải Nhất), $3,000 USD (Giải Nhì), $2,000 USD (Giải Ba)  
**Hạn chót nộp bài:** 11/01/2027  
**Cổng nộp bài chính thức:** `https://cognizant-agenticweb.devpost.com`

---

## Câu Chuyện Tầm Cỡ Davos Giúp Tranh Top 3 Giải Thưởng

1. **Tác động Xã hội Toàn cầu (Social Good) đậm bản sắc Việt Nam:** Đưa tinh hoa Làng nghề Truyền thống và Nông sản OCOP Việt Nam (**Gốm men ngọc Bát Tràng**, **Lụa tơ tằm Vạn Phúc**, **Cà phê Arabica Cầu Đất Đà Lạt**, **Trà cổ thụ Shan Tuyết Hà Giang**) xuất khẩu trực tiếp ra thế giới mà không qua 4 tới 5 tầng trung gian, giúp nghệ nhân và nông dân giữ lại thêm **+48% thu nhập** với chi phí máy chủ **$0/tháng** (tiết kiệm $2,000/tháng phí phần mềm SaaS cho hợp tác xã nông thôn).
2. **Đồ họa 3D PBR Đẳng Cấp Quốc Tế:** Kiến trúc Apple Park kết hợp bản sắc Việt Nam đương đại với **bục điều phối CEO khắc họa tiết Trống Đồng Đông Sơn 12 cánh** (ánh sáng studio `RoomEnvironment` PBR chân thực), **chậu gốm men ngọc Bát Tràng**, **quả địa cầu thương mại toàn cầu 3D** và **7 Robot AI Humanoid điêu khắc khớp cơ khí thật**.
3. **Liên kết liên trang thực tế giữa 2 Website Open Agentic Web:** Website #1 (**VietOrigin Export OS 3D**) gọi chéo trực tiếp sang Website #2 (**VietCraft & OCOP Cooperative Portal**) qua thẻ xác nhận **Consent Card** để đọc giá FOB, tồn kho và chứng nhận EVFTA trực tiếp từ hợp tác xã, sau đó tự động bay camera 3D sang **BP1 Global Trade** để giao nhiệm vụ xuất khẩu sang EU.

---

## Cam Kết Bảo Mật Tài Khoản

Chris **không bao giờ** cần gửi số tài khoản ngân hàng, mật khẩu GitHub, mật khẩu Devpost hay khóa API cá nhân vào khung chat. Toàn bộ thao tác đăng nhập, xác minh danh tính và liên kết tài khoản nhận thưởng đều do Chris tự thực hiện trực tiếp trên trình duyệt cá nhân. Khi đạt giải, ban tổ chức Cognizant và Devpost sẽ chuyển tiền thưởng trực tiếp về tài khoản chính chủ của Chris.

---

## Quy Trình 4 Bước Hoàn Tất Nhanh Gọn

### Bước 1: Đưa Cả 2 Website Lên GitHub Pages Để Có Đường Dẫn HTTPS Thật

1. Đăng nhập GitHub cá nhân và tạo 2 kho lưu trữ ở chế độ **Public**:
   * Kho 1: `vietorigin-export-os-3d` (Website #1: Trung tâm Điều phối Xuất khẩu 3D VietOrigin Export OS 3D).
   * Kho 2: `vietcraft-coop-portal` (Website #2: Cổng Hợp tác xã VietCraft & OCOP Cooperative Portal).
2. Bật **GitHub Pages** (`Settings` > `Pages` > `Deploy from a branch` > nhánh `main`, thư mục `/ (root)`) cho cả 2 kho lưu trữ. Sau khoảng 60 giây, Chris sẽ có 2 đường dẫn HTTPS công khai miễn phí:
   * Website #1: `https://<TEN_GITHUB_CUA_CHRIS>.github.io/vietorigin-export-os-3d/`
   * Website #2: `https://<TEN_GITHUB_CUA_CHRIS>.github.io/vietcraft-coop-portal/`

### Bước 2: Cập Nhật Đường Dẫn Partner HTTPS Trước Khi Push Bản Cuối

Địa chỉ `http://127.0.0.1:3890` chỉ chạy trên máy cá nhân khi thử nghiệm cục bộ. Trước khi nộp bài, hãy thay `http://127.0.0.1:3890` bằng đường dẫn GitHub Pages HTTPS thật của Website #2 (`https://<TEN_GITHUB_CUA_CHRIS>.github.io/vietcraft-coop-portal`) tại các vị trí sau trong thư mục `media-agency-os-agentic-web`:

1. `media_agency_os.hocon` và `media_agency_os.network.json`: đổi URL trong `tools` và `link_labels` thành `https://<TEN_GITHUB_CUA_CHRIS>.github.io/vietcraft-coop-portal/vietcraft_coop` (lưu ý cập nhật tên tool trong hướng dẫn thành `vietcraft_coop_portal_vietcraft_coop` nếu đặt dưới thư mục con).
2. `agent-manifest.json`, `.well-known/nsdeploy.json` và `.well-known/nsdeploy-agent.json`: đổi `allowed_peers` thành `["https://<TEN_GITHUB_CUA_CHRIS>.github.io"]` và cập nhật dòng ghi chú `peer_policy.note`.
3. `app.js` (mục `partnerPortal`) và `index.html` (nút pill `VietCraft Co-op Portal`): đổi sang đường dẫn HTTPS thật của Website #2.

Sau đó đẩy mã nguồn lên GitHub:

```bash
cd /Users/nguyenminhanhkiet/.gemini/antigravity/scratch/media-agency-os/contest-win02-agentic-web/media-agency-os-agentic-web
git add .
git commit -m "Release: VietOrigin Export OS 3D with Dong Son PBR 3D Studio and VietCraft Co-op Interoperability"
git push -u origin main
```

### Bước 3: Quay Video Demo 90 Giây Có Cảnh Trống Đồng 3D và Gọi Chéo Consent Card

Quay màn hình ở độ phân giải 1080p theo đúng kịch bản 90 giây ở cuối file `DEVPOST_SUBMISSION.md`, đảm bảo có đủ 3 cảnh đắt giá nhất:

1. Toàn cảnh Trung tâm 3D **VietOrigin Export OS 3D** với bục **Trống Đồng Đông Sơn 12 cánh**, quả địa cầu thương mại toàn cầu, 7 Robot AI Humanoid điêu khắc, chậu gốm men ngọc Bát Tràng và thanh chỉ số **+48% Artisan Uplift** cùng **$0/mo Server**.
2. Cảnh bấm câu hỏi mẫu đầu tiên để hiện **Consent Card** gọi chéo sang **VietCraft & OCOP Cooperative Portal**, bấm **Allow** và nhận giá FOB trực tiếp của Gốm Bát Tràng và Cà phê Cầu Đất Đà Lạt.
3. Cảnh camera 3D tự động bay mượt tới bàn **BP1 Global Trade** và giao nhiệm vụ xuất khẩu EU ngay trên Export HUD.

Tải video lên YouTube ở chế độ **Unlisted** hoặc **Public** rồi sao chép đường dẫn video.

### Bước 4: Nộp Bài Chính Chủ Trên Devpost

1. Truy cập `https://cognizant-agenticweb.devpost.com`, đăng nhập tài khoản Devpost cá nhân của Chris, bấm **Join Hackathon** rồi chọn **Start Project / Submit**.
2. Mở file `DEVPOST_SUBMISSION.md` trong cùng thư mục này, sao chép và dán từng mục tương ứng vào biểu mẫu Devpost:
   * **Project Name** và **Elevator Pitch** (dưới 200 ký tự).
   * **Project Story** (đã hoàn thiện câu chuyện Làng nghề và Nông sản OCOP Việt Nam tầm cỡ Davos).
   * **Built With:** nhập đủ 8 thẻ (`threejs`, `javascript`, `open-agentic-web`, `neuro-san`, `byok`, `html5`, `github-pages`, `ai-agents`).
3. Dán các đường dẫn công khai:
   * **GitHub Repository URL:** `https://github.com/<TEN_GITHUB_CUA_CHRIS>/vietorigin-export-os-3d`
   * **Try it out / Live Demo URL:** `https://<TEN_GITHUB_CUA_CHRIS>.github.io/vietorigin-export-os-3d/`
   * **Video Demo Link:** đường dẫn YouTube 90 giây từ Bước 3.
4. Rà soát lại toàn bộ thông tin, xác nhận điều khoản dự thi và bấm **Submit Project**.

---

## Danh Mục Kiểm Tra Nhanh Trước Khi Bấm Submit

* Cả 2 kho lưu trữ GitHub đều để chế độ **Public** và có sẵn file `LICENSE` (MIT).
* Đường dẫn GitHub Pages của Website #1 mở được trên trình duyệt ẩn danh, cảnh 3D Trống Đồng Đông Sơn và 7 Robot Humanoid hiển thị sắc nét, nút `VietCraft Co-op Portal` dẫn sang Website #2 hoạt động bình thường.
* Khi thử câu hỏi mẫu đầu tiên với khóa API BYOK, **Consent Card** hiện ra rõ ràng trước khi gọi sang VietCraft & OCOP Cooperative Portal.
* Video demo có thời lượng dưới 2 phút theo đúng thể lệ của Cognizant.
* Toàn bộ thao tác đăng nhập và nộp bài đều thực hiện bằng tài khoản chính chủ của Chris.
