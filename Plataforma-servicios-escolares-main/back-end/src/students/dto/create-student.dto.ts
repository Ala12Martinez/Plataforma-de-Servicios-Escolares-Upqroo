import {
  IsString,
  IsNumber,
  IsOptional,
  IsBoolean,
  IsEmail,
} from 'class-validator';
import { Document } from '../../documents/entities/document.entity';

export class CreateStudentDto {
  @IsString()
  name: string;

  @IsString()
  school_id: string;

  @IsString()
  Flastname: string;

  @IsString()
  Slastname: string;

  @IsString()
  gender: string;

  @IsString()
  career: string;

  @IsNumber()
  startPeriod: number;

  @IsBoolean()
  status: boolean;

  @IsEmail()
  email?: string;
  @IsOptional()
  documento?: Document;
}
