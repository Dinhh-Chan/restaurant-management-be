import { PartialType } from "@nestjs/swagger";
import { TableTransfer } from "../entities/table-transfer.entity";

export class ConditionTableTransferDto extends PartialType(TableTransfer) {}
