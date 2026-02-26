import { PartialType } from "@nestjs/swagger";
import { TableMerge } from "../entities/table-merge.entity";

export class ConditionTableMergeDto extends PartialType(TableMerge) {}
