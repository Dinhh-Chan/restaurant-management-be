import { OmitType } from "@nestjs/swagger";
import { TableTransfer } from "../entities/table-transfer.entity";

export class CreateTableTransferDto extends OmitType(TableTransfer, ["_id"]) {}
