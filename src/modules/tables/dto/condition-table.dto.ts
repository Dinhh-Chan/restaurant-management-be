import { PartialType } from "@nestjs/swagger";
import { Table } from "../entities/table.entity";

export class ConditionTableDto extends PartialType(Table) {}
