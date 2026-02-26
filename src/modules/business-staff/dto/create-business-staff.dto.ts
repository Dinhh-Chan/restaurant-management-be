import { OmitType } from "@nestjs/swagger";
import { BusinessStaff } from "../entities/business-staff.entity";

export class CreateBusinessStaffDto extends OmitType(BusinessStaff, ["_id"]) {}
