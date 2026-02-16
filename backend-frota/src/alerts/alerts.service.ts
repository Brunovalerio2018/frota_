import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAlertDto } from './dto/create-alert.dto';
import { UpdateAlertDto } from './dto/update-alert.dto';
import { FindOptionsWhere, In, Repository } from 'typeorm';
import { Alert } from './entities/alert.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class AlertsService {
  constructor(
    @InjectRepository(Alert)
    private readonly repo: Repository<Alert>,
  ) {}

  create(dto: CreateAlertDto) {
    const alert = this.repo.create(dto);
    return this.repo.save(alert);
  }

  findAll(filters?: { status?: string; severity?: string }) {
    const where: FindOptionsWhere<Alert> = {};

    if (filters?.status) where.status = filters.status as any;
    if (filters?.severity) where.severity = filters.severity as any;

    return this.repo.find({
      where,
      relations: ['vehicle'],
    });
  }

  findActive() {
    return this.repo.find({
      where: {
        status: In(['OPEN', 'IN_PROGRESS']),
      },
      relations: ['vehicle'],
    });
  }

  findByVehicle(vehicleId: string) {
    return this.repo.find({
      where: {
        vehicle: { id: vehicleId } as any,
      },
      relations: ['vehicle'],
    });
  }

  async findOne(id: string) {
    const alert = await this.repo.findOne({
      where: { id },
      relations: ['vehicle'],
    });

    if (!alert) {
      throw new NotFoundException('Alert não encontrado');
    }

    return alert;
  }

  update(id: string, dto: UpdateAlertDto) {
    return this.repo.update(id, dto);
  }

  assign(id: string) {
    return this.repo.update(id, {
      status: 'IN_PROGRESS',
    });
  }

  resolve(id: string) {
    return this.repo.update(id, {
      status: 'RESOLVED',
      resolvedAt: new Date(),
    });
  }

  remove(id: string) {
    return this.repo.delete(id);
  }
}
