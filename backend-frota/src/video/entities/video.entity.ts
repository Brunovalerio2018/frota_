import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';

import { Vehicle } from '../../vehicles/entities/vehicle.entity';

@Entity('video_streams')
export class VideoStream {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  streamUrl: string;

  @Column({ default: true })
  isActive: boolean;

  // cada vídeo pertence a 1 veículo
  @ManyToOne(() => Vehicle, (vehicle) => vehicle.videos, {
    onDelete: 'CASCADE',
  })
  vehicle: Vehicle;

  @CreateDateColumn()
  createdAt: Date;
}
