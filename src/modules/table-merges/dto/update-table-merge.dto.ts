import { PartialType } from "@nestjs/swagger";
import { CreateTableMergeDto } from "./create-table-merge.dto";

export class UpdateTableMergeDto extends PartialType(CreateTableMergeDto) {}
