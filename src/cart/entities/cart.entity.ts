import { Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "../../users/user.entity.js";
import { CartItem } from "./cart-item.entity.js";
import { type Relation } from "typeorm";

@Entity('carts')
export class Cart {

    @PrimaryGeneratedColumn()
    id: number;

    @OneToOne(() => User)
    @JoinColumn({ name: 'userId' })
    user: Relation<User>;

    @OneToMany(() => CartItem, item => item.cart)
    items: Relation<CartItem[]>;
}