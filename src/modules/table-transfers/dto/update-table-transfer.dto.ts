import { PartialType } from "@nestjs/swagger";
import { CreateTableTransferDto } from "./create-table-transfer.dto";

export class UpdateTableTransferDto extends PartialType(
    CreateTableTransferDto,
) {}
