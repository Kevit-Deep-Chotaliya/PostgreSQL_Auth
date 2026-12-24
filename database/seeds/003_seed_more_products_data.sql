INSERT INTO products (id, name, img, price, color, size)
VALUES
(49, 'Ultrawide 4K LED Monitor', 'monitor.avif', 34999, 'Matte Black', '34 inch'),
(51, 'Foldable 4K Camera Drone', 'drone.avif', 28999, 'Grey', 'Compact'),
(52, 'Standalone VR Gaming Headset', 'vrheadset.avif', 31999, 'White', '128GB'),
(53, 'Official Size Leather Basketball', 'basketball.avif', 1199, 'Orange', 'Size 7'),
(54, 'Cast Iron Hex Dumbbell Set', 'dumbbells.avif', 1899, 'Black', '5kg x 2'),
(57, 'Velvet Matte Red Lipstick', 'lipstick.avif', 499, 'Crimson Red', '3.5g'),
(58, 'Nude Shimmer Eyeshadow Palette', 'eyeshadow.avif', 899, 'Multi', '12 Shades'),
(59, 'Soft Synthetic Makeup Brush Set', 'makeupbrush.avif', 749, 'Black & Gold', '8 Pieces'),
(60, 'Classic Belted Trench Coat', 'trenchcoat.avif', 3999, 'Beige', 'S, M, L, XL'),
(61, 'Floral Linen Midi Dress', 'summerdress.avif', 1899, 'Floral White', 'S, M, L'),
(62, 'Tailored Slim-Fit Blazer', 'blazer.avif', 4499, 'Navy Blue', '38, 40, 42'),
(63, 'Patterned Silk Neck Scarf', 'scarf.avif', 699, 'Ivory & Gold', '70x70cm'),
(64, 'Minimalist Sterling Silver Ring', 'silverring.avif', 1299, 'Silver', 'US 6-9'),
(65, 'Structured Leather Tote Bag', 'Totebag.avif', 2599, 'Tan', 'Large'),
(66, 'Stainless Steel Espresso Maker', 'coffee.avif', 8999, 'Brushed Steel', '1.5L'),
(67, 'Forged Carbon Steel Chef Knife', 'knife.avif', 1499, 'Steel & Black', '8 inch')

ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    img = EXCLUDED.img,
    price = EXCLUDED.price,
    color = EXCLUDED.color,
    size = EXCLUDED.size;

-- Reset the auto-increment sequence to the latest product ID.
SELECT setval(
    pg_get_serial_sequence('products', 'id'),
    (SELECT MAX(id) FROM products),
    true
);