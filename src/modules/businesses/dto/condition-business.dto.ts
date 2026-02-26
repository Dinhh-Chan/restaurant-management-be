import { PartialType } from "@nestjs/swagger";
import { Business } from "../entities/business.entity";

export class ConditionBusinessDto extends PartialType(Business) {}
