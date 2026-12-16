# Quy ước Frontend (React)

Stack: React 19, Vite 7, JavaScript (không dùng TypeScript), react-router-dom v6 (`createBrowserRouter`), Redux Toolkit, axios, Ant Design 6, Tailwind CSS 4, React Compiler.

## 1. Cấu trúc `frontend/src`

```
main.jsx            Khai báo toàn bộ route + Redux Provider
App.jsx             Khung trang admin (/dashboard/*)
page/admin/         Trang quản trị: mỗi file là một route
page/client/        Trang người dùng
page/auth/          Login, Register
components/<entity>/  Form, modal, chi tiết dùng trong trang admin: <entity>.form.jsx, <entity>.edit.jsx, <entity>.detail.jsx
layout/admin/       Header, Sider, Footer của admin
layout/client/      Header, Footer, ProductCard, Pagination, ... của client
layout/response/    Trang Success, Error, RouteError
service/<entity>/api.js   Các hàm gọi API của entity đó
service/auth/       Redux store, authSlice, storage (localStorage)
utils/axios.custom.js     Axios instance dùng chung
```

## 2. Đặt tên

| Loại | Quy tắc | Ví dụ |
|---|---|---|
| Page, layout component | PascalCase, file `.jsx` | `ProductDetail.jsx`, `AppHeader.jsx` |
| Component trong `components/` | `<entity>.<vai trò>.jsx` | `product.form.jsx`, `user.edit.jsx` |
| Hàm gọi API | `<động từ><Tên>API` | `fetchAllProductsAPI`, `createProductAPI`, `updateProductIsHotAPI` |
| Biến, state, props nội bộ | camelCase | `isOpenEditProductModal`, `pageSize`, `totalPages` |
| Key dữ liệu gửi lên hoặc nhận về từ API | **snake_case** | `product.stock_quantity`, `{ product_id: id }`, `dataIndex: 'full_name'`, `params: { category_id }` |
| Tên field trong antd `Form.Item` khi giá trị gửi thẳng lên API | snake_case | `<Form.Item name="stock_quantity">` |

Code cũ còn vài hàm không có hậu tố `API` (`getCart`, `addToCart`). Hàm mới **luôn thêm hậu tố `API`**.

## 3. Gọi API

- **Luôn dùng axios instance** `import axios from "../../utils/axios.custom"`. Không `import axios from "axios"`, không dùng `fetch`. Ngoại lệ duy nhất là upload ảnh lên Cloudinary (`service/img/api.js`).
- Mỗi hàm API đặt trong `service/<entity>/api.js`, chỉ return promise, không xử lý UI:

  ```js
  const fetchAllOrdersByAdminAPI = (page, size, status) => {
      const URL_BACKEND = `/api/admin/orders`;
      return axios.get(URL_BACKEND, {
          params: { page, size, status: status || undefined, category_id: categoryId || undefined },
      });
  };
  ```

- URL viết đường dẫn tương đối bắt đầu bằng `/api/...`. `baseURL` lấy từ `VITE_BACKEND_URL`: khi dev là `http://localhost:8082`, khi chạy Docker thì để rỗng (cùng origin, đi qua nginx).
- Tham số lọc rỗng thì truyền `undefined` (`value || undefined`), để axios không gửi lên.
- Khi truyền cả object API vào component bằng spread (`<ProductCard {...product} />`), props nhận được sẽ có tên snake_case. Đổi tên ngay ở chỗ lấy props: `({ product_img: productImg, stock_quantity: stockQuantity = 0 })`.
- **Interceptor đã bóc response sẵn.** Kết quả `await` nhận được chính là body của backend, không phải axios response:

  ```js
  const res = await fetchAllProductsAPI(1, 10);
  res.data        // mảng sản phẩm, hoặc object với ApiResponse
  res.meta        // phân trang (với PaginationResponse)
  res.message     // message tiếng Việt từ backend
  ```

  **Không** viết `res.data.data`.
- Lỗi cũng đã được bóc. Trong `catch (err)`, `err` là body lỗi của backend: `err.message`, `err.errors`, `err.status`.
- Không tự xử lý 401 và không tự gắn header `Authorization`. Interceptor đã làm cả hai.

## 4. Gọi API trong trang

```jsx
const [data, setData] = useState([]);
const [loading, setLoading] = useState(false);

const loadData = async () => {
    setLoading(true);
    try {
        const res = await fetchAllProductsByAdminAPI(current, pageSize, searchText);
        setData(res.data ?? []);
        setTotal(res.meta?.total_items ?? 0);
    } catch (err) {
        message.error(err?.message || "Lỗi khi tải dữ liệu");
    } finally {
        setLoading(false);
    }
};

useEffect(() => { loadData(); }, [current, pageSize, searchText]);
```

- Thông báo cho người dùng dùng `message` của antd, nội dung tiếng Việt. Ưu tiên hiển thị `err.message` mà backend trả về.
- Phân trang gửi `page` bắt đầu từ 1, khớp với `current` của antd `Table`/`Pagination`.

## 5. State & xác thực

- Redux chỉ dùng cho `auth` (`user`, `access_token`, `isAuthenticated`). Dữ liệu của từng trang để trong `useState` của trang đó.
- Đăng nhập thành công thì làm cả hai việc:

  ```js
  dispatch(setCredentials({ user, access_token }));
  setAuthToStorage({ user, access_token });
  ```

- Đăng xuất thì gọi `logoutAPI()`, sau đó `dispatch(logout())` và `clearAuthStorage()`.
- Đọc và ghi localStorage chỉ qua các hàm trong `service/auth/storage.js`. Không gọi `localStorage.getItem("access_token")` rải rác trong code.

## 6. Routing

- Mọi route khai báo trong `main.jsx`. Mỗi route có `errorElement: <RouteError />`.
- Trang cần đăng nhập thì bọc trong `<RequireAuth>`.
- Trang admin thêm vào `children` của route `/dashboard`, dạng `/dashboard/<tên>`. Đồng thời thêm menu tương ứng trong `layout/admin/AppSider.jsx`.

## 7. UI

- **Trang admin** dùng component của Ant Design (`Table`, `Form`, `Modal`, `Card`, …). Form tạo/sửa đặt trong `components/<entity>/` và mở dạng `Modal`.
- **Trang client** dùng Tailwind utility class. Màu nhấn chính là `#db4444`. Tái sử dụng các component trong `layout/client/` (`Header`, `Footer`, `ProductCard`, `Pagination`, `SectionTag`, `ViewAllButton`) thay vì viết lại.
- Toàn bộ text hiển thị viết tiếng Việt.
- Ảnh sản phẩm upload qua `uploadToCloudinary` (antd `Upload` `customRequest`). Backend chỉ lưu URL ảnh.

## 8. Lệnh

```bash
cd frontend
npm install
npm run dev     # http://localhost:5173
npm run lint    # chạy trước khi commit
npm run build
```
