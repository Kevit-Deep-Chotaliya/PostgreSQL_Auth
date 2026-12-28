import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique } from "typeorm";
import { User } from "../../users/user.entity.js";
import { type Relation } from "typeorm";
import { Product } from "../../products/entities/product.entity.js";

@Entity("wishlist_items")
@Unique("uq_wishlist_user_product", ["user", "productId"])
@Index("idx_wishlist_user", ["user"])
export class WishlistItems {

    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => User, {
        onDelete: "CASCADE"
    })
    @JoinColumn({ name: "userId"})
    user: Relation<User>;

    @Column({ type: "int" })
    productId: number;

    @ManyToOne(() => Product, {
        onDelete: "CASCADE"
    })
    @JoinColumn({ name: "productId" })
    product: Relation<Product>;

    @CreateDateColumn({
        type: "timestamptz"
    })
    createdAt: Date;
}