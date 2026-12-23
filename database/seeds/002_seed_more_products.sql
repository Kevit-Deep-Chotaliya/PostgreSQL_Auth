
INSERT INTO products (id, name, img, price, color, size)
VALUES
(29, 'Casual Travel Bag', 'bag1.avif', 1499, 'Black', 'Standard'),
(30, 'Genuine Leather Belt', 'belt.avif', 799, 'Brown', '32, 34, 36, 38'),
(31, 'Slim Fit Chinos', 'chinos.avif', 1499, 'Beige', '30, 32, 34, 36'),
(32, 'Classic Denim Trousers', 'denims.avif', 1799, 'Blue', '30, 32, 34, 36'),
(33, 'Modern Desk Mat', 'deskmet.avif', 599, 'Black', 'Standard'),
(34, 'Travel Duffle Bag', 'dufflebag.avif', 1999, 'Grey', 'Standard'),
(35, 'Formal Office Shoes', 'fromalshoes.avif', 2499, 'Black', 'UK 6-10'),
(36, 'Hydrating Lip Balm', 'lipbalm.avif', 299, 'Pink', 'Standard'),
(37, 'Performance Laptop', 'laptop1.avif', 54999, 'Silver', 'Standard'),
(38, 'Ceramic Coffee Mug', 'mug.avif', 399, 'White', '350ml'),
(39, 'Premium Notebook', 'notebook.avif', 249, 'Brown', 'A5'),
(40, 'Smartphone', 'phone.avif', 19999, 'Black', 'Standard'),
(41, 'Casual Polo T-Shirt', 'polotshirt.avif', 899, 'Navy Blue', 'S, M, L, XL'),
(42, 'Fast Charging Power Bank', 'powerbank.avif', 1499, 'Black', '20000mAh'),
(43, 'Comfortable Casual Slides', 'slides.avif', 699, 'Black', 'UK 6-10'),
(44, 'Sunscreen SPF 50', 'sunscreen.avif', 499, 'White', '50ml'),
(45, 'Android Tablet', 'tablet.avif', 14999, 'Grey', 'Standard'),
(46, 'Adjustable Camera Tripod', 'tripod.avif', 1299, 'Black', 'Standard'),
(47, 'Winter Woollen Cap', 'wintercap.avif', 499, 'Black', 'Free Size'),
(48, 'Non-Slip Yoga Mat', 'yogamet.avif', 999, 'Purple', 'Standard')
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    img = EXCLUDED.img,
    price = EXCLUDED.price,
    color = EXCLUDED.color,
    size = EXCLUDED.size;

SELECT setval(
    pg_get_serial_sequence('products', 'id'),
    (SELECT MAX(id) FROM products),
    true
);
