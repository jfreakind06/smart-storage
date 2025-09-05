import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('boxes')
export class Box {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  barcode: string;

  @Column()
  userId: string;

  @Column({ type: 'json', nullable: true })
  items: string[];

  @Column({ 
    type: 'text',
    default: 'pending',
    enum: ['pending', 'stored', 'in_transit', 'delivered']
  })
  status: 'pending' | 'stored' | 'in_transit' | 'delivered';

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
