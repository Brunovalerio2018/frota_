import {
  Entity, PrimaryGeneratedColumn, Column,
  ManyToOne, CreateDateColumn, Index
} from 'typeorm';
import { Vehicle } from '../../vehicles/entities/vehicle.entity';

@Entity('trackings')
export class Tracking {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @Column('decimal', { precision: 10, scale: 7 })
  latitude: number;

  @Column('decimal', { precision: 10, scale: 7 })
  longitude: number;

  @Column({ default: 0 })
  speed: number;

  @ManyToOne(() => Vehicle, (vehicle) => vehicle.trackings)
  vehicle: Vehicle;

  @CreateDateColumn()
  createdAt: Date;
}
