# Tài liệu dự án TechStore

Tài liệu quy ước code. **Code mới phải tuân theo các file trong thư mục này.** Nếu muốn đổi quy ước, sửa tài liệu trước rồi mới sửa code.

| File | Nội dung |
|---|---|
| [api-conventions.md](api-conventions.md) | Hợp đồng API giữa backend và frontend: URL, đặt tên field, format response, phân trang, lỗi, xác thực |
| [backend-conventions.md](backend-conventions.md) | Spring Boot: cấu trúc package, cách viết controller / service / repository, exception, validation |
| [frontend-conventions.md](frontend-conventions.md) | React: cấu trúc thư mục, gọi API, state, routing, UI |
| [new-feature-checklist.md](new-feature-checklist.md) | Các bước thêm một tính năng / endpoint mới từ DB đến UI |

Tài liệu khác:
- `backend/README.md`: danh sách endpoint với request/response mẫu. Cập nhật file này mỗi khi thêm hoặc sửa endpoint.
- `CLAUDE.md`: tổng quan kiến trúc và lệnh build/run.

## Chạy nhanh

```bash
cd docker
docker compose up -d --build
```

Sau đó mở http://localhost. API dùng cùng địa chỉ, dưới `/api`.
