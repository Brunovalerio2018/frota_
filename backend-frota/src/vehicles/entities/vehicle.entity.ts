import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  CreateDateColumn,
} from 'typeorm';

import { Company } from '../../companies/entities/company.entity';
import { Tracking } from '../../tracking/entities/tracking.entity';
import { Alert } from '../../alerts/entities/alert.entity';
import { VideoStream } from '../../video/entities/video.entity';

@Entity('vehicles')
export class Vehicle {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  plate: string;

  @Column()
  model: string;

  @Column({ default: 'TRUCK' })
  type: 'TRUCK' | 'BUS';

  @ManyToOne(() => Company, (company) => company.vehicles)
  company: Company;

  @OneToMany(() => Tracking, (tracking) => tracking.vehicle)
  trackings: Tracking[];

  @OneToMany(() => Alert, (alert) => alert.vehicle)
  alerts: Alert[];

  @OneToMany(() => VideoStream, (video) => video.vehicle)
  videos: VideoStream[];

  @CreateDateColumn()
  createdAt: Date;
}
