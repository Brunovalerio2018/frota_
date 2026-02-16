import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';

import * as bcrypt from 'bcrypt';
import { pdateUserIdDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  // ============= CREATE =============
  async create(createUserDto: CreateUserDto): Promise<User> {
    // Verificar se email já existe
    const existingUser = await this.findByEmail(createUserDto.email);
    if (existingUser) {
      throw new ConflictException('E-mail já cadastrado');
    }

    // Mapear campos adicionais para a entidade
    const userData: Partial<User> = {
      name: createUserDto.name,
      email: createUserDto.email,
      password: createUserDto.password,
      phone: createUserDto.phone,
      companyId: createUserDto.companyId,
    };

    // Campos adicionais que não estão na entidade
    // Serão ignorados automaticamente pelo TypeORM
    const user = this.usersRepository.create(userData);
    return this.usersRepository.save(user);
  }

  // ============= FIND ONE =============
  async findOne(id: string): Promise<User> {
    const user = await this.usersRepository.findOne({
      where: { id },
      relations: ['company'],
    });

    if (!user) {
      throw new NotFoundException(`Usuário com ID ${id} não encontrado`);
    }

    return user;
  }

  // ============= FIND BY EMAIL =============
  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOne({
      where: { email },
      select: ['id', 'email', 'password', 'name', 'role', 'companyId', 'isActive'],
    });
  }

  // ============= FIND ALL =============
  async findAll(): Promise<User[]> {
    return this.usersRepository.find({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        phone: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
        companyId: true,
      },
      relations: ['company'],
    });
  }

  // ============= UPDATE =============
  async update(id: string, updateUserDto: pdateUserIdDto): Promise<User> {
    const user = await this.findOne(id);

    // Mapear dados para update
    const updateData: Partial<User> = { ...updateUserDto };

    // Se tiver senha, fazer hash
    if (updateData.password) {
      const saltRounds = 10;
      updateData.password = await bcrypt.hash(updateData.password, saltRounds);
    }

    await this.usersRepository.update(id, updateData);
    return this.findOne(id);
  }

  // ============= REMOVE =============
  async remove(id: string): Promise<void> {
    const user = await this.findOne(id);
    await this.usersRepository.remove(user);
  }

  // ============= UPDATE LAST LOGIN =============
  async updateLastLogin(id: string): Promise<void> {
    await this.usersRepository.update(id, { lastLoginAt: new Date() });
  }

  // ============= BUSCA POR EMAIL (compatibilidade) =============
  async buscaPorLogin(login: string): Promise<User | null> {
    // Adaptação: login agora é email
    return this.findByEmail(login);
  }

  // ============= BUSCA POR ID (compatibilidade) =============
  async buscaPorId(id: string): Promise<User> {
    return this.findOne(id);
  }

  // ============= BUSCA TODOS (compatibilidade) =============
  async buscaTodos(): Promise<User[]> {
    return this.findAll();
  }
}