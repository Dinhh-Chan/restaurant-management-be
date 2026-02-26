import { SqlRepository } from "@module/repository/sequelize/sql.repository";
import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { ModelCtor } from "sequelize-typescript";
import { TableTransfer } from "../entities/table-transfer.entity";
import { TableTransferRepository } from "./table-transfer-repository.interface";

@Injectable()
export class TableTransferRepositoryImpl
    extends SqlRepository<TableTransfer>
    implements TableTransferRepository
{
    constructor(
        @InjectModel(TableTransfer)
        private readonly tableTransferModel: ModelCtor<TableTransfer>,
    ) {
        super(tableTransferModel);
    }
}
