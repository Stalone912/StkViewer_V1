# Cài app STK Job lên iPhone

## 1. Bot (repo hiện tại)
1. Chép các file trong STK_JOB_v5.6.zip vào repo, nhớ cả `.github/workflows/run.yml`.
2. Actions → CafeF Auto Stock Scanner → Run workflow, chọn force_run = true.
3. Chạy xong, repo có thêm nhánh `app-data` là được.

## 2. Trang app (repo mới, để public)
Repo này chỉ chứa giao diện, KHÔNG có dữ liệu hay danh mục.
1. Tạo repo mới, ví dụ `stk-app`, chọn Public.
2. Tải hết file trong STK_APP.zip lên thư mục gốc (gồm cả thư mục `lib`).
3. Settings → Pages → Deploy from a branch → `main`, `/ (root)` → Save.
4. Chờ vài phút, link là `https://TEN-TAI-KHOAN.github.io/stk-app/`

## 3. Mã khoá
1. GitHub → Settings (của tài khoản) → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token.
2. Repository access: Only select repositories → chọn đúng repo của bot.
3. Permissions → Repository permissions → Contents: **Read and write** (để ghi lệnh từ app; chỉ xem thì Read-only). Không bật quyền nào khác.
4. Copy mã `github_pat_...`. Mã hết hạn thì app sẽ báo, tạo mã mới dán lại.

## 4. iPhone
1. Mở link ở bước 2 bằng Safari → nút Chia sẻ → Thêm vào MH chính.
2. Mở bằng ICON vừa tạo (không phải Safari) → bấm "Tải về máy".
3. Nhập repo của bot (ten/ten-repo), dán mã khoá, bấm "Lưu và tải về".

Từ đó mỗi lần mở app sẽ tự kiểm tra bản mới, hoặc bấm "Cập nhật".
