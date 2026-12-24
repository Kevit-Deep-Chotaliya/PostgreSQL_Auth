
INSERT INTO categories (name, slug)
VALUES
    ('Electronics', 'electronics'),
    ('Cosmetics', 'cosmetics'),
    ('Sports', 'sports'),
    ('Fashion', 'fashion'),
    ('Accessories', 'accessories'),
    ('Home & Kitchen', 'home-kitchen')
ON CONFLICT (slug)
DO UPDATE SET
    name = EXCLUDED.name;

SELECT * FROM categories ORDER BY id;
