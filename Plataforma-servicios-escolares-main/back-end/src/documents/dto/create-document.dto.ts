import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { DocumentStatus } from 'src/common/enum/status.enum';

export class CreateDocumentDto {
  @IsString()
  @IsOptional()
  actNac?: string;

  @IsString()
  @IsOptional()
  bachilleratoCert?: string;

  @IsString()
  @IsOptional()
  constanciaDerechosIMSS?: string;

  @IsString()
  @IsOptional()
  curp?: string;

  @IsString()
  @IsOptional()
  compDomicilio?: string;

  @IsString()
  @IsOptional()
  pagoInscripcion?: string;

  @IsString()
  @IsOptional()
  pagoPrope?: string;

  @IsString()
  @IsOptional()
  foto?: string;

  @IsString()
  @IsOptional()
  registroInscripcion?: string;

  @IsEnum(DocumentStatus)
  status: DocumentStatus

  @IsNotEmpty()
  @IsString()
  schoolId: string; 
}
