
-- Assign categories to existing products

-- ELECTRONICS
UPDATE products
SET "categoryId" = (
    SELECT id FROM categories WHERE slug = 'electronics'
)
WHERE id IN (
    1, 4, 5, 9, 14, 15, 17, 37,
    40, 42, 45, 46, 49, 51, 52
);

-- COSMETICS
UPDATE products
SET "categoryId" = (
    SELECT id FROM categories WHERE slug = 'cosmetics'
)
WHERE id IN (
    2, 8, 18, 19, 26, 36, 44, 57, 58, 59
);

-- SPORTS
UPDATE products
SET "categoryId" = (
    SELECT id FROM categories WHERE slug = 'sports'
)
WHERE id IN (
    6, 11, 16, 48, 53, 54
);

-- FASHION
UPDATE products
SET "categoryId" = (
    SELECT id FROM categories WHERE slug = 'fashion'
)
WHERE id IN (
    3, 7, 10, 20, 21, 22, 23, 31,
    32, 35, 41, 43, 60, 61, 62
);

-- ACCESSORIES
UPDATE products
SET "categoryId" = (
    SELECT id FROM categories WHERE slug = 'accessories'
)
WHERE id IN (
    12, 13, 25, 27, 29, 30, 34, 47,
    63, 64, 65
);

-- HOME & KITCHEN
UPDATE products
SET "categoryId" = (
    SELECT id FROM categories WHERE slug = 'home-kitchen'
)
WHERE id IN (
    24, 28, 33, 38, 39, 66, 67
);
