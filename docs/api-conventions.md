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

**Toàn bộ API dùng `snake_case`**: request body, response body, query param, và tên field trong lỗi validation.

```json
{ "id": 1, "full_name": "Nguyễn Văn A", "phone_number": "09...", "is_enabled": true, "created_at": "..." }
```

- Backend bật sẵn `spring.jackson.property-naming-strategy=SNAKE_CASE` trong `application.properties`. Field Java **vẫn viết camelCase** (`private Long stockQuantity;`), Jackson tự chuyển thành `stock_quantity`. **Không cần, và không nên, gắn `@JsonProperty`** cho từng field.
- Query param thì Jackson không tự chuyển. Phải ghi rõ tên snake_case:

  ```java
  @RequestParam(value = "category_id", required = false) Long categoryId
  ```

  Nếu dùng `@GetMapping(params = {...})` thì tên trong `params` cũng phải là snake_case.
- Ở frontend, **key của dữ liệu API** viết snake_case: `product.stock_quantity`, `{ product_id: id }`, `dataIndex: 'full_name'`, `<Form.Item name="full_name">`. **Biến, state và props nội bộ của JS vẫn viết camelCase**: `const [totalPages, setTotalPages]`, `stockQuantity = 0`.
- Dữ liệu xác thực cũng tuân theo quy tắc này: response `{ "access_token", "user" }`, localStorage `access_token`, cookie `rf_token`.
- Query param ví dụ: `?category_id=1&min_price=100&product_status=PUBLISHED`.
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

- `message` hiện viết bằng tiếng Việt, dùng để hiển thị trực tiếp cho người dùng. Giao diện client đã chuyển sang tiếng Anh, nên message hiện trên trang client sẽ là tiếng Việt cho tới khi backend được dịch.
- `status` phải trùng với HTTP status của response.

### Response danh sách có phân trang: `PaginationResponse<T>`

```json
{
  "meta": { "page": 1, "size": 10, "total_pages": 5, "total_items": 45 },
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
