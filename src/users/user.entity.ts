import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('users')
export class User {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({ unique: true })
    email: string;

    @Column({ select: false, nullable: true })
    password: string;

    @Column({ type: 'varchar', default: 'user'})
    role: string;

    @Column({ name: 'refresh_token', type: 'text', nullable: true, select: false })
    refreshToken: string | null;

    @Column({ type: 'timestamptz', nullable: true })
    lastLoginAt: Date | null;
}