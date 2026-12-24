import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Product } from "../../products/entities/product.entity.js";
import { type Relation } from "typeorm";

@Entity('categories')
export class Category {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({
        type: "varchar",
        length: 100,
        unique: true
    })
    name: string;

    @Column({
        type: "varchar",
        length: 100,
        unique: true
    })
    slug: string;

    @OneToMany(() => Product, (product) => product.category)
    products: Relation<Product[]>;
}