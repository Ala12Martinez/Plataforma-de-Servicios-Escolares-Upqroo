import { IsOptional, IsInt, Min, IsEnum } from 'class-validator';
import { DocumentStatus, ExtensionStatus } from 'src/common/enum/status.enum';

export class FilterPaginationDto {
  @IsOptional()
  @IsInt()
  @Min(1)
  page?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  limit?: number;

  @IsOptional()
  career?: string;

  @IsOptional()
  search?: string;

  @IsOptional()
  @IsEnum(DocumentStatus, { message: 'El estado debe ser PENDING o COMPLETE' })
  documentStatus?: DocumentStatus | 'NULL';

  @IsOptional()
  @IsEnum(ExtensionStatus, {
    message: 'El estado debe ser ACTIVE, EXPIRED o NULL',
  })
  extensionStatus?: ExtensionStatus;
}
