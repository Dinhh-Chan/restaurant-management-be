import { OmitType } from "@nestjs/swagger";
import { TableMerge } from "../entities/table-merge.entity";

export class CreateTableMergeDto extends OmitType(TableMerge, ["_id"]) {}
