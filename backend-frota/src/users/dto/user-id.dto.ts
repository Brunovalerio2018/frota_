import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsUUID, IsEmail } from 'class-validator';

export class UserIdDto {
  @ApiProperty({ 
    description: 'ID do usuário (UUID)',
    required: false, 
    example: '550e8400-e29b-41d4-a716-446655440000' 
  })
  @IsOptional()
  @IsUUID('4', { message: 'ID deve ser um UUID válido' })
  @IsString({ message: 'ID deve ser uma string' })
  id?: string;  // 👈 Agora é string (UUID), não number

  @ApiProperty({ 
    description: 'E-mail do usuário',
    required: false, 
    example: 'usuario@email.com' 
  })
  @IsOptional()
  @IsEmail({}, { message: 'E-mail inválido' })
  email?: string;  // 👈 Mudamos de 'login' para 'email'
}


import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsOptional, IsString } from "class-validator";

export class UsersPorIdDto {
  @IsNumber()
  @IsOptional()
  @ApiProperty({ description: "ID do usuário", required: false, example: 1 })
  id?: number;

  @IsString()
  @IsOptional()
  @ApiProperty({ description: "Login do usuário", required: false, example: "admin" })
  login?: string;
}
    