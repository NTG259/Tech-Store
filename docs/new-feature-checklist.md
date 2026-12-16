# Checklist thêm tính năng mới

Ví dụ minh hoạ: thêm resource `Brand` có trang quản trị CRUD.

## Backend

- [ ] **Entity**: `domain/product/Brand.java`, có `@Entity @Table(name = "brands")`, Lombok getter/setter, `Long id` IDENTITY, `Instant createdAt` với `@PrePersist`.
- [ ] **DTO request**: `domain/dto/BrandRequestDTO.java`, gắn validation với message tiếng Việt.
- [ ] **DTO response** (nếu entity có field không nên trả ra): `domain/product/BrandResponse.java`, kèm converter `utils/convert/BrandConvert.java`.
- [ ] **Search request** (nếu có danh sách lọc): `domain/search/BrandSearchRequest.java` và `utils/specification/BrandSpecification.java`.
- [ ] **Repository**: `repository/BrandRepository extends JpaRepository<Brand, Long>, JpaSpecificationExecutor<Brand>`.
- [ ] **ErrorCode**: thêm `BRAND_NOT_FOUND`, `BRAND_ALREADY_EXIST`, … vào `utils/exception/ErrorCode.java`.
- [ ] **Service**: interface `service/BrandService.java` và `service/implement/BrandServiceImpl.java`.
  - [ ] Trả về `ApiResponse` hoặc `PaginationResponse`, message tiếng Việt.
  - [ ] Lỗi thì ném `BusinessException`.
  - [ ] Thao tác ghi nhiều bảng có `@Transactional`.
- [ ] **Controller**: `controller/admin/AdminBrandController.java`, gắn `@RequestMapping("/api/admin/brands")` và `@Valid @RequestBody`. Nếu client cũng cần thì thêm `controller/client/BrandController.java` với `/api/client/brands`.
- [ ] **Phân quyền**: nếu endpoint client cần public (không đăng nhập) thì thêm vào `permitAll()` trong `SecurityConfig`.
- [ ] **Tài liệu API**: thêm mục vào `backend/README.md`, có request và response mẫu.

## Frontend

- [ ] **API**: `service/brand/api.js` với các hàm `fetchAllBrandsByAdminAPI`, `createBrandAPI`, `updateBrandAPI`, `deleteBrandAPI`, dùng `utils/axios.custom`.
- [ ] **Component**: `components/brand/brand.form.jsx` (tạo mới), `brand.edit.jsx` (sửa), và `brand.detail.jsx` nếu cần.
- [ ] **Trang**: `page/admin/Brands.jsx`, gồm antd `Table`, phân trang `page`/`size`, ô tìm kiếm, và `Popconfirm` khi xoá.
- [ ] **Route**: thêm `{ path: "/dashboard/brands", Component: Brands }` vào `main.jsx`.
- [ ] **Menu**: thêm mục vào `layout/admin/AppSider.jsx`.
- [ ] **Ngôn ngữ**: text trang admin viết tiếng Việt. Nếu tính năng có phần hiển thị ở trang client thì text viết tiếng Anh và dùng theme tối (xem [frontend-conventions.md](frontend-conventions.md#7-ui)).

## Kiểm tra trước khi commit

- [ ] `cd backend && ./gradlew bootJar -x test` build được.
- [ ] `cd frontend && npm run lint && npm run build` không lỗi.
- [ ] Chạy `docker compose up -d --build` trong `docker/`, rồi thử trên http://localhost:
  - [ ] Gọi không có token thì trả 401.
  - [ ] User thường gọi API admin thì trả 403.
  - [ ] Dữ liệu sai thì trả 400, kèm `errors.fields`.
  - [ ] Tạo mới, sửa, xoá chạy đúng. Tiếng Việt có dấu lưu và hiển thị đúng.
- [ ] Request, response và query param đều dùng snake_case, theo [api-conventions.md](api-conventions.md#2-đặt-tên-field-json). `@RequestParam` nhiều từ đã ghi rõ tên snake_case.
