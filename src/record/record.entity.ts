import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('records')
export class RecordEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column('text')
  content: string;
}