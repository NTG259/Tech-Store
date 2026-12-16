-- Chạy một lần khi khởi tạo volume lần đầu.
-- Bảng do Hibernate tạo (ddl-auto=update), file này chỉ đảm bảo charset của database.
CREATE DATABASE IF NOT EXISTS ltw
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
