import { IsDate, IsEnum, IsString } from "class-validator";
import { ExtensionStatus } from "src/common/enum/status.enum";

export class CreateExtensionDto {

    @IsDate()
    expirationDate: Date
    
    @IsString()
    documentUrl: string

    @IsEnum(ExtensionStatus, { message: 'Invalid status value' })
    status?: ExtensionStatus;

    @IsString()
    student: string

}