import { BaseRepository } from "@module/repository/common/base-repository.interface";
import { TableTransfer } from "../entities/table-transfer.entity";

export interface TableTransferRepository
    extends BaseRepository<TableTransfer> {}
