CREATE TABLE wishlist_items (
    id SERIAL PRIMARY KEY,

    "userId" INTEGER NOT NULL,

    "productId" INTEGER NOT NULL,

    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_wishlist_user
        FOREIGN KEY ("userId")
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_wishlist_product
        FOREIGN KEY ("productId")
        REFERENCES products(id)
        ON DELETE CASCADE,

    CONSTRAINT uq_wishlist_user_product
        UNIQUE ("userId", "productId")
);

CREATE INDEX idx_wishlist_user
ON wishlist_items ("userId");