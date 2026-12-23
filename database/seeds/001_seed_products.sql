
INSERT INTO products (id, name, img, price, color, size)
VALUES
(1, 'Canon DSLR Camera', 'canon.png', 45999, 'Black', 'N/A'),
(2, 'Cetaphil Moisturising Cream', 'cream.webp', 599, 'White & Green', '100g'),
(3, 'Black Crocs Clogs', 'crocs.webp', 1299, 'Black', 'UK 6-10'),
(4, 'Wireless Bluetooth Earbuds', 'buds.webp', 1499, 'Black', 'Standard'),
(5, 'Fantech Gaming Controller', 'gp11.png', 1899, 'Black & Red', 'Standard'),
(6, 'Adidas Football Boots', 'jr.png', 2499, 'Neon Yellow & Black', 'UK 7-10'),
(7, 'Quilted Bomber Jacket', 'jacket.png', 2999, 'Dark Green', 'M, L, XL'),
(8, 'Cetaphil Moisturising Lotion', 'lotion.webp', 399, 'White & Green', '118ml'),
(9, 'Studio Wireless Over-Ear Headphones', 'headphones.avif', 3499, 'Matte Black', 'Standard'),
(10, 'Minimalist Analog Wristwatch', 'watch.avif', 2799, 'White & Silver', '40mm'),
(11, 'Nike Air Running Sneakers', 'sneakers.avif', 4999, 'Crimson Red', 'UK 7-11'),
(12, 'Canvas Travel Backpack', 'backpack.avif', 1799, 'Charcoal Grey', '28L'),
(13, 'Classic Wayfarer Sunglasses', 'sunglass.avif', 1199, 'Tortoise Shell', 'Medium'),
(14, 'Mechanical RGB Gaming Keyboard', 'keyboard.avif', 3299, 'Black', 'Full Size'),
(15, 'Ergonomic Wireless Mouse', 'mouse.avif', 1299, 'Graphite', 'Standard'),
(16, 'AMOLED Fitness Smartwatch', 'smartwatch.avif', 3999, 'Midnight Black', '44mm'),
(17, 'Portable Bluetooth Speaker', 'speaker.avif', 2199, 'Teal Blue', 'Standard'),
(18, 'Hydrating Vitamin C Face Serum', 'serum.avif', 649, 'Amber & White', '30ml'),
(19, 'Daily Gentle Foaming Cleanser', 'cleanser.avif', 449, 'White', '150ml'),
(20, '100% Cotton Crewneck T-Shirt', 'tshirt.avif', 699, 'Pure White', 'S, M, L, XL'),
(21, 'Fleece Pullover Hoodie', 'hoodie.avif', 1699, 'Heather Grey', 'M, L, XL'),
(22, 'Slim Fit Denim Jeans', 'jeans.avif', 1999, 'Indigo Blue', '30, 32, 34, 36'),
(23, 'Classic Low-Top Leather Sneakers', 'leather_sneaker.avif', 2899, 'Tan & White', 'UK 6-10'),
(24, 'Insulated Stainless Steel Flask', 'flask.avif', 799, 'Mint Green', '750ml'),
(25, 'Genuine Leather Bifold Wallet', 'wallet.avif', 999, 'Espresso Brown', 'Standard'),
(26, 'Woody Eau De Parfum', 'perfume.avif', 2499, 'Clear & Black', '100ml'),
(27, 'Twill Cotton Baseball Cap', 'cap.avif', 549, 'Navy Blue', 'Adjustable'),
(28, 'LED Study & Desk Lamp', 'lamp.avif', 1399, 'Brushed Silver', 'Standard')
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    img = EXCLUDED.img,
    price = EXCLUDED.price,
    color = EXCLUDED.color,
    size = EXCLUDED.size;

-- Reset the auto-generated ID sequence
SELECT setval(
    pg_get_serial_sequence('products', 'id'),
    COALESCE((SELECT MAX(id) FROM products), 1),
    EXISTS (SELECT 1 FROM products)
);
