import { PartialType } from "@nestjs/swagger";
import { BusinessStaff } from "../entities/business-staff.entity";

export class ConditionBusinessStaffDto extends PartialType(BusinessStaff) {}
