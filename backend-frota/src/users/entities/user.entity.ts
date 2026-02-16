import {
  Entity, 
  PrimaryGeneratedColumn, 
  Column,
  ManyToOne, 
  OneToMany, 
  CreateDateColumn, 
  UpdateDateColumn, 
  Index,
  BeforeInsert,
  BeforeUpdate,
} from 'typeorm';
import { Exclude } from 'class-transformer';
import { Company } from '../../companies/entities/company.entity';
import { ChatMessage } from '../../chat/entities/chat.entity';
import { Vehicle } from '../../vehicles/entities/vehicle.entity';
import * as bcrypt from 'bcrypt';

export enum UserRole {
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  DRIVER = 'DRIVER',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100 })
  name: string;

  @Index({ unique: true })
  @Column({ length: 100 })
  email: string;

  @Exclude() // 👈 Remove a senha das respostas JSON automáticas
  @Column({ select: false }) // 👈 Não seleciona por padrão nas queries
  password: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.DRIVER,
  })
  role: UserRole;

  @Column({ nullable: true })
  phone?: string;

  @Column({ default: true })
  isActive: boolean;

  @Column({ nullable: true })
  lastLoginAt?: Date;

  @ManyToOne(() => Company, (company) => company.users, { nullable: true })
  company?: Company;

  @Column({ nullable: true })
  companyId?: string;

  @OneToMany(() => Vehicle, (vehicle) => vehicle.id)
  vehicles: Vehicle[];

  @OneToMany(() => ChatMessage, (chat) => chat.user)
  messages: ChatMessage[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // 👇 HOOKS para hash automático da senha
  @BeforeInsert()
  @BeforeUpdate()
  async hashPassword() {
    // Só faz hash se a senha foi modificada
    if (this.password) {
      const saltRounds = 10;
      this.password = await bcrypt.hash(this.password, saltRounds);
    }
  }

  // 👇 Método auxiliar para comparar senhas
  async comparePassword(plainPassword: string): Promise<boolean> {
    return bcrypt.compare(plainPassword, this.password);
  }
}