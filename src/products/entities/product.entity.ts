import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Category } from "../../categories/entities/category.entity.js";
import { type Relation } from "typeorm";

@Entity("products")
export class Product {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar', length: 255 })
    name: string;

    @Column({ type: 'varchar', length: 500 })
    img: string;

    @Column({
        type: 'decimal',
        precision: 10,
        scale: 2,
        transformer: {
            to: (value: number) => value,
            from: (value: string) => Number(value),
        }
    })
    price: number;

    @Column({ type: 'varchar', length: 100 })
    color: string;


    @Column({ type: 'varchar', length: 100 })
    size: string;

    @ManyToOne(() => Category, (category) => category.products, {
        nullable: true,
        onDelete: "RESTRICT",
    })
    @JoinColumn({ name: "categoryId" })
    category: Relation<Category>;
}