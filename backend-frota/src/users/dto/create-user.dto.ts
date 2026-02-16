import { ApiProperty } from '@nestjs/swagger';
import { 
  IsString, 
  IsEmail, 
  IsNotEmpty, 
  IsOptional, 
  IsEnum,
  MinLength,
  Matches,
} from 'class-validator';

export enum UserRole {
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  DRIVER = 'DRIVER',
}

export class CreateUserDto {
  @ApiProperty({ 
    description: 'Nome completo do usuário',
    example: 'João Silva',
    required: true 
  })
  @IsString({ message: 'Nome deve ser uma string' })
  @IsNotEmpty({ message: 'Nome é obrigatório' })
  @MinLength(3, { message: 'Nome deve ter no mínimo 3 caracteres' })
  name: string;  // 👈 Alinhado com a entidade (name, não nome)

  @ApiProperty({ 
    description: 'E-mail do usuário',
    example: 'joao@email.com',
    required: true 
  })
  @IsEmail({}, { message: 'E-mail inválido' })
  @IsNotEmpty({ message: 'E-mail é obrigatório' })
  email: string;

  @ApiProperty({ 
    description: 'Senha do usuário',
    example: '123456',
    required: true,
    minLength: 6 
  })
  @IsString({ message: 'Senha deve ser uma string' })
  @IsNotEmpty({ message: 'Senha é obrigatória' })
  @MinLength(6, { message: 'Senha deve ter no mínimo 6 caracteres' })
  password: string;  // 👈 Alinhado com a entidade (password, não senha)

  @ApiProperty({ 
    description: 'Papel/função do usuário',
    enum: UserRole,
    default: UserRole.DRIVER,
    required: false 
  })
  @IsEnum(UserRole, { message: 'Perfil inválido' })
  @IsOptional()
  role?: UserRole;  // 👈 Alinhado com a entidade (role, não perfil)

  @ApiProperty({ 
    description: 'Telefone para contato',
    example: '+5511999999999',
    required: false 
  })
  @IsString({ message: 'Telefone deve ser uma string' })
  @IsOptional()
  phone?: string;  // 👈 Alinhado com a entidade

  @ApiProperty({ 
    description: 'Endereço do usuário',
    example: 'Rua ABC, 123',
    required: false 
  })
  @IsString({ message: 'Endereço deve ser uma string' })
  @IsOptional()
  address?: string;  // 👈 Campo adicional (não está na entidade, opcional)

  @ApiProperty({ 
    description: 'CPF do usuário',
    example: '12345678900',
    required: false 
  })
  @IsString({ message: 'CPF deve ser uma string' })
  @IsOptional()
  @Matches(/^\d{11}$/, { message: 'CPF deve ter 11 dígitos' })
  cpf?: string;  // 👈 Campo adicional

  @ApiProperty({ 
    description: 'Matrícula do usuário',
    example: '12345',
    required: false 
  })
  @IsString({ message: 'Matrícula deve ser uma string' })
  @IsOptional()
  registration?: string;  // 👈 Campo adicional (matrícula)

  @ApiProperty({ 
    description: 'ID da empresa',
    example: 'uuid-da-empresa',
    required: false 
  })
  @IsString({ message: 'ID da empresa deve ser uma string' })
  @IsOptional()
  companyId?: string;
}