# Ý định: Landing page trang chủ "Tiệm Phép Thuật Hẻm Xéo"

> Trạng thái: đã xác nhận (2026-12-16). Đây là tài liệu ý định, chưa phải spec kỹ thuật.
>
> **Cập nhật 2026-12-16:** toàn bộ chữ trên giao diện phía khách hàng chuyển sang **tiếng Anh**. Tên tiệm tiếng Anh là **Crooked Lane Magic Shop** (dịch nghĩa "Hẻm Xéo", không dùng tên "Diagon Alley"). Khu admin và thông báo lỗi từ backend vẫn bằng tiếng Việt.

## Bối cảnh

TechStore được đổi giao diện thành một tiệm bán đồ phù thủy, đồ fan Harry Potter. Đợt này gồm hai việc:

1. Làm lại trang chủ (`/`, hiện là `frontend/src/page/client/HomePage`, được khai báo trong `main.jsx`) thành một landing page gây ấn tượng ngay khi khách vào trang.
2. Thêm trang xem trailer phim `/movies`.

## Ý định

| Mục | Nội dung |
|---|---|
| **Kết quả cần có** | Trang chủ `/` thành landing page **tĩnh**, phần chính là hiệu ứng **parallax nhiều lớp**: ảnh và chữ trôi với tốc độ khác nhau khi cuộn để tạo chiều sâu. Có nút **"Xem tất cả sản phẩm"** dẫn tới `/products`. |
| **Người dùng** | Khách vào trang lần đầu, cần thấy bị cuốn hút và hiểu ngay đây là tiệm bán đồ phù thủy. |
| **Thế nào là thành công** | Trang trông đẹp, bí ẩn, có chiều sâu, cuộn mượt cả trên điện thoại. Toàn bộ chữ trên giao diện bằng tiếng Việt. |
| **Ràng buộc** | Chỉ sửa frontend. Trang này không gọi API, nội dung là dữ liệu tĩnh. Không dùng Three.js hay 3D thật. |

## Nhận diện và bản quyền

- **Tên tiệm:** **Tiệm Phép Thuật Hẻm Xéo**.
- **Phong cách:** phù thủy bí ẩn, được gợi cảm hứng từ Harry Potter nhưng là thiết kế riêng.
- **Không dùng:**
  - logo Harry Potter
  - huy hiệu Hogwarts hay huy hiệu bốn nhà
  - ảnh nhân vật hay ảnh từ phim
  - font chữ chính thức

  Tất cả đều là tài sản có bản quyền hoặc đã đăng ký nhãn hiệu của Warner Bros.
- **Tên Harry Potter** chỉ xuất hiện trong tên sản phẩm, ví dụ "Đũa phép Elder Wand", "Khăn quàng nhà Gryffindor".
- **Hình ảnh:** tự vẽ bằng SVG/CSS hoặc lấy ảnh miễn phí bản quyền.

## Cấu trúc trang

1. **Hero parallax**, các lớp xếp từ xa đến gần:
   1. trời đêm và trăng
   2. lâu đài trên đồi
   3. sương mù
   4. nến bay, cú đưa thư
   5. sách phép và đũa ở lớp trước
   6. tiêu đề tiệm
2. **Các nhóm hàng:** đũa phép, áo choàng và khăn bốn nhà, sách và bản đồ, phụ kiện.
3. **Sản phẩm nổi bật:** vài sản phẩm mẫu, dữ liệu tĩnh.
4. **Rạp Chiếu Bóng:** giới thiệu ngắn và nút dẫn sang `/movies`.
5. **Nút "Xem tất cả sản phẩm"** dẫn tới `/products`.

## Trang xem trailer `/movies`

- **Tên hiển thị:** "Rạp Chiếu Bóng". Trang công khai, không cần đăng nhập. Dùng cùng theme tối với landing page.
- **Nội dung:** danh sách 8 phần phim Harry Potter, mỗi phần có tên, năm, tóm tắt ngắn và poster tự thiết kế. Không dùng poster chính thức.
- **Cách xem:** bấm vào một phim thì mở trình phát nhúng từ YouTube, chiếu **trailer chính thức**.
- **Dữ liệu:** tĩnh, khai báo trong frontend (tên, năm, tóm tắt, YouTube ID của trailer). Không gọi API.
- **Không làm:**
  - Trọn bộ phim. Phim thuộc bản quyền của Warner Bros, nên không host và không nhúng từ nguồn lậu.
  - Gợi ý sản phẩm liên quan dưới mỗi phim, vì cần dữ liệu thật từ backend.
- **Lối vào:**
  - Section "Rạp Chiếu Bóng" trên landing page.
  - Mục **"Phim"** trong menu header.

## Theme: thư viện về đêm (tối)

- **Nền:** nâu gỗ sẫm, gần như đen.
- **Chữ:** màu kem, như giấy da cũ.
- **Điểm nhấn:** vàng đồng, như ánh nến và gáy sách mạ vàng.
- **Chiều sâu:** lớp xa mờ dần vào bóng tối, lớp gần được ánh nến chiếu sáng.
- **Font** (Google Fonts, đều có chân và hiển thị đủ dấu tiếng Việt):
  - Tiêu đề: Cormorant Garamond hoặc Playfair Display.
  - Nội dung: EB Garamond.

## Ngoài phạm vi

- Trang `/products` và trang chi tiết sản phẩm.
- Tính năng upload và xem PDF mô tả sản phẩm. Dự kiến làm sau ở trang sản phẩm.
- Giao diện giỏ hàng, thanh toán, khu admin.
- Mọi thay đổi ở backend, kể cả model dữ liệu.
- Header và footer chung phía khách hàng: giữ nguyên trong đợt này. Ngoại lệ duy nhất là thêm mục "Phim" vào menu header.

## Ghi chú cho các đợt sau

- Sản phẩm vẫn dùng model `Product`/`Category` hiện có.
- Phần mô tả sản phẩm dự kiến là file PDF để khách xem trên trang sản phẩm. Cách lưu file (Cloudinary? trường `description` hay một trường mới?) chưa chốt.
