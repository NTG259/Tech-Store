# Quy ước API

## 1. URL

| Prefix | Ai được gọi | Ví dụ |
|---|---|---|
| `/api/auth/**` | Public | `/api/auth/login` |
| `/api/client/products/**`, `/api/client/categories/**`, `/api/address/**` | Public | `/api/client/products/{id}` |
| `/api/client/**` (còn lại) | `USER` hoặc `ADMIN` | `/api/client/cart` |
| `/api/admin/**` | `ADMIN` | `/api/admin/products` |

Phân quyền được cấu hình tập trung trong `SecurityConfig`. Không dùng `@PreAuthorize` rải rác trong code.

Quy tắc:
- `@RequestMapping` **luôn bắt đầu bằng `/`**, ví dụ `"/api/admin/users"`, không viết `"api/admin/users"`.
- Tên resource là danh từ số nhiều, viết thường, ngăn cách bằng `-`: `/api/admin/products`, `/api/client/orders`.
- Hành động CRUD dùng đúng HTTP method:

| Hành động | Method + URL | HTTP status thành công |
|---|---|---|
| Lấy danh sách (có phân trang) | `GET /resources?page=&size=&...filter` | 200 |
| Lấy chi tiết | `GET /resources/{id}` | 200 |
| Tạo | `POST /resources` | 201 |
| Cập nhật toàn bộ | `PUT /resources/{id}` | 200 |
| Cập nhật một phần hoặc một thuộc tính | `PATCH /resources/{id}/{field}` | 200 |
| Xoá | `DELETE /resources/{id}` | 200 |

- Hành động không phải CRUD thì đặt động từ ở cuối URL: `POST /api/client/cart/checkout`, `POST /api/auth/refresh`.

## 2. Đặt tên field JSON

- **Token và dữ liệu xác thực: `snake_case`**. Đây là quy ước đã thống nhất:
  - response login và refresh: `{ "access_token": "...", "user": {...} }`
  - localStorage: `access_token`, `user`
  - Redux `auth` state: `access_token`
  - cookie refresh token: `rf_token`
- Ở backend, field Java vẫn viết camelCase. Để ra JSON snake_case, dùng `@JsonProperty`:

  ```java
  @JsonProperty("access_token")
  private String accessToken;
  ```

- Các field nghiệp vụ còn lại (`fullName`, `stockQuantity`, `categoryId`, `totalItems`, …) **hiện đang là camelCase**, và frontend đang đọc theo đúng tên này. Không đổi tên một field đơn lẻ. Nếu chuyển sang snake_case thì phải đổi đồng loạt cả backend lẫn frontend trong cùng một lần.
- Query param viết camelCase, giống tên field: `?categoryId=1&minPrice=100`.
- Enum gửi và nhận dạng chuỗi viết HOA: `PUBLISHED`, `ADMIN`, `PENDING`.
- Thời gian dùng `Instant`, serialize sang ISO-8601 UTC.

## 3. Format response

### Response thường: `ApiResponse<T>`

```json
{
  "data": { },
  "message": "Tạo sản phẩm thành công",
  "errors": null,
  "status": 201
}
```

- `message` viết bằng tiếng Việt, dùng để hiển thị trực tiếp cho người dùng.
- `status` phải trùng với HTTP status của response.

### Response danh sách có phân trang: `PaginationResponse<T>`

```json
{
  "meta": { "page": 1, "size": 10, "totalPages": 5, "totalItems": 45 },
  "data": [ ]
}
```

- `page` **bắt đầu từ 1** ở phía client. Backend tự trừ 1 khi tạo `PageRequest`, và `PaginationUtil` cộng lại 1 khi trả về.
- `page` và `size` là bắt buộc trên mọi endpoint danh sách.

### Response lỗi

Response lỗi dùng chung khung `ApiResponse`, với `data = null`:

```json
{ "data": null, "message": "Không tìm thấy sản phẩm", "errors": "PRODUCT_NOT_FOUND", "status": 404 }
```

Lỗi validation (`@Valid`) trả `errors` dạng object:

```json
{
  "data": null,
  "message": "Dữ liệu đầu vào không hợp lệ",
  "errors": { "code": "VALIDATION_ERROR", "fields": { "email": "Email không hợp lệ" } },
  "status": 400
}
```

Frontend hiển thị `message`. Nếu có `errors.fields` thì gắn từng lỗi vào ô input tương ứng.

| HTTP | Khi nào |
|---|---|
| 400 | Dữ liệu sai, vi phạm nghiệp vụ (ví dụ không đủ hàng trong kho) |
| 401 | Chưa đăng nhập hoặc token hết hạn. Frontend sẽ tự gọi refresh |
| 403 | Đã đăng nhập nhưng không đủ quyền |
| 404 | Không tìm thấy dữ liệu |
| 409 | Trùng dữ liệu unique (email, tên sản phẩm, danh mục) |
| 500 | Lỗi không lường trước. Không chủ động ném lỗi này cho một trường hợp nghiệp vụ |

## 4. Xác thực

1. `POST /api/auth/login` trả `access_token` trong body, và set cookie HttpOnly `rf_token` chứa refresh token.
2. Mỗi request gửi header `Authorization: Bearer <access_token>`.
3. Khi nhận 401, frontend gọi `POST /api/auth/refresh`. Request này gửi kèm cookie, nhận về `access_token` mới, rồi gửi lại request ban đầu. Toàn bộ việc này đã có sẵn trong `utils/axios.custom.js`, không viết lại.
4. JWT có claim `roles` (`USER` / `ADMIN`) và `sub` là email. Backend lấy user hiện tại bằng `SecurityUtils.getCurrentUserLogin()`. **Không nhận `userId` từ client** cho các thao tác trên dữ liệu của chính người dùng (giỏ hàng, đơn hàng, profile).
