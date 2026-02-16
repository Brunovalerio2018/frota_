import {
  Controller, // ✅ IMPORTE O CONTROLLER
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  Query,
  NotFoundException,
} from '@nestjs/common'; // ✅ Use @Controller, não @Injectable

import {
  InjectRepository,
} from '@nestjs/typeorm';

import {
  Repository,
  In,
  FindOptionsWhere,
} from 'typeorm';

import { Alert } from './entities/alert.entity';
import { CreateAlertDto } from './dto/create-alert.dto';
import { UpdateAlertDto } from './dto/update-alert.dto';

@Controller('v1/alerts') // ✅ AGORA SIM: @Controller, não @Injectable
export class AlertsController {
  constructor(
    @InjectRepository(Alert)
    private readonly repo: Repository<Alert>,
  ) {}

  @Post() // ✅ Adicione os decorators de rota
  create(@Body() dto: CreateAlertDto) {
    const alert = this.repo.create(dto);
    return this.repo.save(alert);
  }

  @Get()
  findAll(@Query('status') status?: string, @Query('severity') severity?: string) {
    const where: FindOptionsWhere<Alert> = {};

    if (status) where.status = status as any;
    if (severity) where.severity = severity as any;

    return this.repo.find({
      where,
      relations: ['vehicle'],
    });
  }

  @Get('active')
  findActive() {
    return this.repo.find({
      where: {
        status: In(['OPEN', 'IN_PROGRESS']),
      },
      relations: ['vehicle'],
    });
  }

  @Get('vehicle/:vehicleId')
  findByVehicle(@Param('vehicleId') vehicleId: string) {
    return this.repo.find({
      where: {
        vehicle: { id: vehicleId },
      },
      relations: ['vehicle'],
    });
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const alert = await this.repo.findOne({
      where: { id },
      relations: ['vehicle'],
    });

    if (!alert) {
      throw new NotFoundException('Alert não encontrado');
    }

    return alert;
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateAlertDto) {
    return this.repo.update(id, dto);
  }

  @Patch(':id/assign')
  assign(@Param('id') id: string) {
    return this.repo.update(id, {
      status: 'IN_PROGRESS',
    });
  }

  @Patch(':id/resolve')
  resolve(@Param('id') id: string) {
    return this.repo.update(id, {
      status: 'RESOLVED',
      resolvedAt: new Date(),
    });
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.repo.delete(id);
  }
}