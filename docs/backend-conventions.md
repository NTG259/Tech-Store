# Quy ước Backend (Spring Boot)

Stack: Spring Boot 4, Java 17, Gradle (Kotlin DSL), Spring Data JPA + MySQL, Spring Security OAuth2 Resource Server (JWT HS), Lombok.

## 1. Cấu trúc package `com.store.BE`

```
config/                 Security, CORS, xử lý lỗi 401/403
controller/admin/       API cho ADMIN       (/api/admin/**)
controller/client/      API cho người dùng  (/api/client/**)
controller/auth/        Đăng nhập, đăng ký, refresh
domain/<feature>/       Entity + request/response của feature: cart, order, product, user
domain/dto/             DTO request dùng chung
domain/search/          Object chứa tham số lọc cho API danh sách
domain/response/        ApiResponse, PaginationResponse, Meta, ...
repository/             Spring Data JPA repository
service/                Interface service
service/implement/      Class implement service
utils/convert/          Chuyển Entity <-> DTO, PaginationUtil, SlugUtils
utils/exception/        BusinessException, ErrorCode, GlobalException
utils/security/         SecurityUtils, UserDetailsService
utils/specification/    JPA Specification cho tìm kiếm và lọc
```

Thêm tính năng mới thì đặt file đúng các thư mục trên. Không tạo thêm cấp package mới nếu không cần.

## 2. Đặt tên

| Loại | Quy tắc | Ví dụ |
|---|---|---|
| Entity | Danh từ số ít, `@Table(name = "<số nhiều snake_case>")` | `Product` ↔ `products` |
| Cột DB | Hibernate tự chuyển camelCase sang snake_case | `stockQuantity` → `stock_quantity` |
| Request DTO | `<Tên>RequestDTO` hoặc `<Tên>Request` | `ProductRequestDTO`, `CartRequest` |
| Response DTO | `<Tên>Response` | `ProductResponse`, `OrderResponse` |
| Tham số lọc | `<Tên>SearchRequest` | `ProductSearchRequest` |
| Service | Interface `<Tên>Service` + class `<Tên>ServiceImpl` | `ProductService` / `ProductServiceImpl` |
| Converter | `<Tên>Convert`, chỉ chứa method static | `ProductConvert.convertToProduct(dto)` |
| Specification | `<Tên>Specification.filter(req)` | `ProductSpecification.filter(req)` |

## 3. Controller

- Controller chỉ làm 3 việc: nhận tham số, gọi service, trả về `ResponseEntity`. **Không đặt logic nghiệp vụ hay gọi repository trực tiếp trong controller.**
- Inject dependency qua constructor bằng `@RequiredArgsConstructor` và field `private final`.
- Body request bắt buộc có `@Valid @RequestBody`.
- Kiểu trả về:
  - một đối tượng hoặc một hành động: `ResponseEntity<ApiResponse<T>>`
  - danh sách có phân trang: `ResponseEntity<PaginationResponse<T>>`
- Phân trang: nhận `page` (bắt đầu từ 1) và `size`, rồi tạo `PageRequest.of(page - 1, size)`.
- Tham số query nhiều từ phải ghi rõ tên snake_case: `@RequestParam(value = "min_price", required = false) Long minPrice`.

```java
@RestController
@RequestMapping("/api/admin/products")
@RequiredArgsConstructor
public class AdminProductController {
    private final ProductService productService;

    @PostMapping
    public ResponseEntity<ApiResponse<Product>> create(@Valid @RequestBody ProductRequestDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(productService.createProduct(dto));
    }
}
```

- Lấy user đang đăng nhập:

  ```java
  String email = SecurityUtils.getCurrentUserLogin()
          .orElseThrow(() -> new BusinessException(ErrorCode.UNAUTHORIZED));
  ```

## 4. Service

- Interface đặt ở `service/`. Class implement đặt ở `service/implement/`, đánh dấu `@Service` và `implements` interface đó.
- Service trả về `ApiResponse<T>` hoặc `PaginationResponse<T>`, và `message` viết tiếng Việt:

  ```java
  return new ApiResponse<>(saved, "Tạo sản phẩm thành công", null, HttpStatus.CREATED.value());
  ```

- Method thay đổi nhiều bảng cùng lúc (checkout, tạo đơn, trừ kho) phải có `@Transactional`.
- Kiểm tra tồn tại bằng `findById(...).orElseThrow(() -> new BusinessException(ErrorCode.X_NOT_FOUND))`.

## 5. Xử lý lỗi

- **Chỉ ném `BusinessException(ErrorCode.X)`.** Không tự `return ResponseEntity.badRequest()`, không `throw new RuntimeException("...")`.
- Lỗi mới thì thêm một giá trị vào enum `ErrorCode`, gồm HTTP status đúng và message tiếng Việt:

  ```java
  ORDER_NOT_FOUND(HttpStatus.NOT_FOUND, "Không tìm thấy đơn hàng"),
  ```

- Dùng đúng mã lỗi theo ngữ cảnh. Ví dụ xoá sản phẩm không tồn tại thì dùng `PRODUCT_NOT_FOUND`, không dùng `INTERNAL_SERVER_ERROR`.
- `GlobalException` tự chuyển exception thành response. Không cần `try/catch` trong controller.

## 6. Entity & DTO

- Entity dùng Lombok `@Getter @Setter @NoArgsConstructor @AllArgsConstructor`. **Không dùng `@Data`** trên entity, vì nó sinh `equals`/`hashCode`/`toString` gây vòng lặp với quan hệ hai chiều.
- ID: `@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;`
- Enum lưu dạng chuỗi: `@Enumerated(EnumType.STRING)`.
- Thời gian tạo: field `Instant createdAt`, gán trong `@PrePersist`.
- Validation (`@NotBlank`, `@Positive`, `@Size`, …) đặt trên **DTO request**. Message validation viết tiếng Việt.
- Không trả entity có field nhạy cảm (`password`, `refreshToken`) ra API. Phải map sang `...Response` hoặc `UserResponseDTO`.
- JSON tự động là snake_case nhờ cấu hình Jackson toàn cục. Field Java vẫn viết camelCase, không gắn `@JsonProperty`. Riêng `@RequestParam` thì phải ghi rõ tên snake_case. Xem [api-conventions.md](api-conventions.md#2-đặt-tên-field-json).

## 7. Tìm kiếm, lọc, phân trang

1. Tạo `<Tên>SearchRequest` trong `domain/search/`, chứa các field lọc.
2. Tạo `<Tên>Specification.filter(req)` trong `utils/specification/`: mỗi field khác null thì thêm một `Predicate`.
3. Repository `extends JpaRepository<T, Long>, JpaSpecificationExecutor<T>`.
4. Trong service:

   ```java
   Page<Product> page = productRepository.findAll(ProductSpecification.filter(req), pageable);
   return PaginationUtil.convertResponse(page);
   ```

## 8. Cấu hình

- Mọi giá trị cấu hình đặt trong `application.properties`. Khi chạy Docker hoặc production thì ghi đè bằng biến môi trường, ví dụ `SPRING_DATASOURCE_URL` hoặc `JWT_SECRET` cho `jwt.secret`.
- Schema DB do Hibernate tự sinh (`ddl-auto=update`). Đổi tên hoặc xoá cột **không** được Hibernate tự xử lý, phải viết SQL tay.
- `jwt.secret` phải là chuỗi base64.

## 9. Test

```bash
cd backend
./gradlew test
./gradlew test --tests "com.store.BE.service.ProductServiceImplTest"
```

Test service nên mock repository bằng Mockito, để không phụ thuộc vào MySQL.
