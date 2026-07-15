import { IsEnum, IsOptional, IsString, MinLength } from 'class-validator';
import { OperationStatus } from '@prisma/client';

export class CreateOperationDto {
  @IsString()
  @MinLength(2)
  title: string;

  @IsOptional()
  @IsString()
  description?: string;
}

export class UpdateOperationDto {
  @IsOptional()
  @IsString()
  @MinLength(2)
  title?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsEnum(OperationStatus)
  status?: OperationStatus;
}
