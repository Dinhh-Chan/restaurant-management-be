import { PartialType } from "@nestjs/swagger";
import { CreateBusinessStaffDto } from "./create-business-staff.dto";

export class UpdateBusinessStaffDto extends PartialType(
    CreateBusinessStaffDto,
) {}
