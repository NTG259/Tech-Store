FROM mysql:8.4

ENV TZ=Asia/Ho_Chi_Minh \
    MYSQL_DATABASE=ltw

# Cấu hình server: utf8mb4 cho tiếng Việt, timezone, tuning nhẹ
COPY my.cnf /etc/mysql/conf.d/my.cnf

# Script khởi tạo: chỉ chạy lần đầu khi volume dữ liệu còn trống.
# Đặt thêm file *.sql / *.sql.gz / *.sh vào init/ (chạy theo thứ tự tên file).
COPY init/ /docker-entrypoint-initdb.d/

EXPOSE 3306

HEALTHCHECK --interval=10s --timeout=5s --start-period=30s --retries=10 \
  CMD mysqladmin ping -h 127.0.0.1 -uroot -p"$MYSQL_ROOT_PASSWORD" --silent || exit 1
