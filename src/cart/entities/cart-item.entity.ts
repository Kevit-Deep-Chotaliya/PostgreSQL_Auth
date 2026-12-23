import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique } from "typeorm";
import { Cart } from "./cart.entity.js";
import { Product } from "../../products/entities/product.entity.js";
import { type Relation } from "typeorm";

@Entity("cart_item")
@Unique(["cart", "productId"])
export class CartItem {

    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Cart, cart => cart.items, {
        onDelete: "CASCADE",
    })
    @JoinColumn({ name: "cartId" })
    cart: Relation<Cart>;

    @Column({ type: "int" })
    productId: number;

    @ManyToOne(() => Product, {
        eager: false,
        onDelete: "RESTRICT",
    })
    @JoinColumn({ name: "productId" })
    product: Relation<Product>;

    @Column({ type: "int", default: 1 })
    quantity: number;
}
