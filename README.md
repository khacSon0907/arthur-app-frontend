# Arthur-App — Frontend

Nền tảng web học tiếng Anh dùng React, TypeScript và Vite. Hiện các trang là khung trống, chưa có chức năng hoặc thiết kế giao diện. Không có backend trong dự án.

## Cài đặt và chạy

Dùng Node.js 22.12 trở lên và npm.

```bash
npm ci
```

Sao chép `.env.example` thành `.env` và điều chỉnh `VITE_API_URL` nếu cần.

```bash
npm run dev
npm run build
npm run lint
npm run format
```

Mở địa chỉ Vite hiển thị. Các trang chưa gọi API. Axios đọc URL từ biến môi trường và gắn token từ khóa `accessToken` trong localStorage nếu có.

## Cấu trúc

- `src/app` chứa router và provider.
- `src/features` chứa các module theo tính năng.
- `src/shared` chứa thành phần và cấu hình dùng chung.
- `src/styles` chứa biến SCSS, reset và kiểu toàn cục.

## Thêm feature

1. Tạo thư mục trong `src/features`. Chỉ tạo thư mục con khi có file.
2. Đặt kiểu dữ liệu trong `types.ts`, hàm gọi HTTP trong `api/*.api.ts` và hook TanStack Query trong `hooks/*.queries.ts`.
3. Tạo trang trong `pages`, xuất API công khai qua `index.ts` và đăng ký route trong `app/router.tsx`.
4. Component dùng hook để lấy dữ liệu. Hook gọi hàm API, hàm API dùng Axios client. Feature khác chỉ import qua `index.ts`. Shared không import feature.

Feature lessons là mẫu tham khảo. Các trang hiện chưa sử dụng hook truy vấn.

## Dashboard và kiểm thử

Dashboard dùng dữ liệu tĩnh trong src/features/dashboard/data/dashboard.ts. Ảnh thay thế nằm trong src/assets/.

- npm run test chạy Vitest và React Testing Library.
- npm run test:e2e chạy Playwright ở 360, 390, 430, 768 và 1440px.
- Cài Chromium trước bằng npx playwright install chromium.
- Ảnh chụp được lưu trong artifacts/screenshots/.
- Dark Mode được lưu trong localStorage.

