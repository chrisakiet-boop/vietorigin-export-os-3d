# Hướng Dẫn Nộp Bài Dự Thi Cho Chris

**Cuộc thi:** Open Agentic Web Challenge (Cognizant)  
**Giải thưởng tiền mặt:** $5,000 USD (Giải Nhất), $3,000 USD (Giải Nhì), $2,000 USD (Giải Ba)  
**Hạn chót nộp bài:** 11/01/2027  
**Cổng nộp bài chính thức:** `https://cognizant-agenticweb.devpost.com`

---

## Cam Kết Bảo Mật Tài Khoản

Chris **không bao giờ** cần gửi số tài khoản ngân hàng, mật khẩu GitHub, mật khẩu Devpost hay khóa API cá nhân vào khung chat. Toàn bộ thao tác đăng nhập, xác minh danh tính và liên kết tài khoản nhận thưởng đều do Chris tự thực hiện trực tiếp trên trình duyệt cá nhân. Khi đạt giải, ban tổ chức Cognizant và Devpost sẽ chuyển tiền thưởng trực tiếp về tài khoản chính chủ của Chris.

---

## Quy Trình 3 Bước Hoàn Tất Trong Khoảng 5 Phút

### Bước 1: Đưa Mã Nguồn Lên GitHub Cá Nhân (Khoảng 2 Phút)

1. Đăng nhập GitHub trên trình duyệt cá nhân của Chris và tạo một kho lưu trữ (Repository) ở chế độ **Public** với tên `media-agency-os-agentic-web`.
2. Mở Terminal trên máy và chạy cụm lệnh sau (thay `<TEN_GITHUB_CUA_CHRIS>` bằng tên tài khoản GitHub thật của Chris):

```bash
cd /Users/nguyenminhanhkiet/.gemini/antigravity/scratch/media-agency-os/contest-win02-agentic-web/media-agency-os-agentic-web
git init
git add .
git commit -m "Initial release: Media Agency OS 3D Open Agentic Web Edition"
git branch -M main
git remote add origin https://github.com/<TEN_GITHUB_CUA_CHRIS>/media-agency-os-agentic-web.git
git push -u origin main
```

### Bước 2: Bật GitHub Pages Để Có Đường Dẫn Chạy Trực Tiếp (Khoảng 1 Phút)

1. Tại trang kho lưu trữ `media-agency-os-agentic-web` trên GitHub, chọn thẻ **Settings** rồi chọn mục **Pages** ở cột bên trái.
2. Tại mục **Build and deployment**, giữ nguyên **Source** là `Deploy from a branch`.
3. Chọn nhánh **`main`** và thư mục **`/ (root)`**, sau đó bấm **Save**.
4. Chờ khoảng 60 giây rồi tải lại trang. GitHub sẽ hiển thị đường dẫn chạy trực tiếp công khai không tốn phí máy chủ có dạng:

```text
https://<TEN_GITHUB_CUA_CHRIS>.github.io/media-agency-os-agentic-web/
```

5. Mở thử đường dẫn này trên trình duyệt để kiểm tra Văn phòng 3D hiển thị đầy đủ và sẵn sàng cho phần quay video ngắn 90 giây.

### Bước 3: Nộp Bài Chính Chủ Trên Devpost (Khoảng 2 Phút)

1. Truy cập `https://cognizant-agenticweb.devpost.com`, đăng nhập tài khoản Devpost cá nhân của Chris và bấm **Join Hackathon** (nếu chưa tham gia) rồi bấm **Start Project / Submit**.
2. Mở file `DEVPOST_SUBMISSION.md` trong cùng thư mục này, sao chép và dán từng mục tương ứng vào biểu mẫu Devpost:
   * **Project Name** và **Elevator Pitch** (đã tối ưu dưới 200 ký tự).
   * **Project Story** (Inspiration, What it does, How we built it, Challenges, Accomplishments, What we learned, What's next).
   * **Built With:** nhập đủ 8 thẻ (`threejs`, `javascript`, `open-agentic-web`, `neuro-san`, `byok`, `html5`, `github-pages`, `ai-agents`).
3. Dán 2 đường dẫn công khai từ Bước 1 và Bước 2:
   * **GitHub Repository URL:** `https://github.com/<TEN_GITHUB_CUA_CHRIS>/media-agency-os-agentic-web`
   * **Try it out / Live Demo URL:** `https://<TEN_GITHUB_CUA_CHRIS>.github.io/media-agency-os-agentic-web/`
4. Quay video màn hình dài 90 giây theo đúng kịch bản có sẵn ở cuối file `DEVPOST_SUBMISSION.md`, tải lên YouTube (chế độ Unlisted hoặc Public) rồi dán đường dẫn video vào mục **Video Demo Link** trên Devpost.
5. Rà soát lại toàn bộ thông tin, xác nhận điều khoản dự thi và bấm **Submit Project**.

---

## Danh Mục Kiểm Tra Nhanh Trước Khi Bấm Submit

* Kho lưu trữ GitHub đang để chế độ **Public** và có sẵn file `LICENSE` (MIT).
* Đường dẫn GitHub Pages mở được trực tiếp trên trình duyệt ẩn danh.
* Video demo có thời lượng dưới 2 phút theo đúng thể lệ của Cognizant.
* Toàn bộ thao tác đăng nhập và nộp bài đều thực hiện bằng tài khoản chính chủ của Chris.
