-- Dữ liệu test: 4 danh mục + 5 sản phẩm cho Crooked Lane Magic Shop.
-- Chạy SAU khi backend đã khởi động ít nhất một lần (Hibernate tạo bảng).
-- Chạy lại nhiều lần vẫn an toàn: tên danh mục/sản phẩm là unique nên INSERT IGNORE bỏ qua bản trùng.
--
-- docker exec -i tech-store-mysql-1 sh -c 'mysql -uroot -p"$MYSQL_ROOT_PASSWORD" --default-character-set=utf8mb4 ltw' < docker/mysql/seed/test-products.sql

SET NAMES utf8mb4;

INSERT IGNORE INTO categories (name, slug, description) VALUES
  ('Wands', 'wands', 'Hand-finished wand replicas.'),
  ('Robes & Scarves', 'robes-scarves', 'Robes and scarves in house colours.'),
  ('Books & Maps', 'books-maps', 'Spellbooks, textbooks and maps of secret passages.'),
  ('Accessories', 'accessories', 'Pendants, pins, quills and other curiosities.');

INSERT IGNORE INTO products
  (name, price, stock_quantity, description, brand, product_img, is_hot, status, category_id, created_at)
VALUES
  ('The Elder Wand (Replica)', 890000, 25,
   'A hand-painted resin replica of the most famous wand of all, with knotted elder-style ridges along its length. 38 cm, comes in a felt-lined box.',
   'Crooked Lane', 'https://placehold.co/600x750/17100b/e8c277/png?text=Elder%5CnWand&font=playfair-display',
   b'1', 'PUBLISHED', (SELECT id FROM categories WHERE slug = 'wands'), NOW(6) - INTERVAL 4 DAY),

  ('Gryffindor House Scarf', 450000, 40,
   'Soft knitted scarf in scarlet and gold stripes with fringed ends. 160 cm long, warm enough for the coldest night up the tower.',
   'Crooked Lane', 'https://placehold.co/600x750/4a0b09/e8b54a/png?text=Gryffindor%5CnScarf&font=playfair-display',
   b'1', 'PUBLISHED', (SELECT id FROM categories WHERE slug = 'robes-scarves'), NOW(6) - INTERVAL 3 DAY),

  ('Marauder''s Map (Replica)', 390000, 15,
   'Folding parchment-style map replica printed on aged paper, with hidden flaps and secret passages. Opens to 120 x 50 cm.',
   'Crooked Lane', 'https://placehold.co/600x750/3b2e18/efe3c8/png?text=Marauder%27s%5CnMap&font=playfair-display',
   b'0', 'PUBLISHED', (SELECT id FROM categories WHERE slug = 'books-maps'), NOW(6) - INTERVAL 2 DAY),

  ('Time-Turner Necklace', 520000, 0,
   'Gold-plated pendant with a spinning inner ring and a tiny hourglass at its heart. Comes on a 60 cm chain. Currently out of stock.',
   'Crooked Lane', 'https://placehold.co/600x750/1d2430/e8c277/png?text=Time-Turner&font=playfair-display',
   b'0', 'PUBLISHED', (SELECT id FROM categories WHERE slug = 'accessories'), NOW(6) - INTERVAL 1 DAY),

  ('Student Wizard Robe', 1250000, 10,
   'Classic black school robe with a deep hood and wide sleeves, lined in soft cotton. One size fits most.',
   'Crooked Lane', 'https://placehold.co/600x750/0c0806/c9a25a/png?text=Wizard%5CnRobe&font=playfair-display',
   b'0', 'PUBLISHED', (SELECT id FROM categories WHERE slug = 'robes-scarves'), NOW(6));
