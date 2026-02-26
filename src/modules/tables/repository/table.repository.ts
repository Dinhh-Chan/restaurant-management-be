import { SqlRepository } from "@module/repository/sequelize/sql.repository";
import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { ModelCtor } from "sequelize-typescript";
import { Table } from "../entities/table.entity";
import { TableRepository } from "./table-repository.interface";

@Injectable()
export class TableRepositoryImpl
    extends SqlRepository<Table>
    implements TableRepository
{
    constructor(
        @InjectModel(Table)
        private readonly tableModel: ModelCtor<Table>,
    ) {
        super(tableModel);
    }
}
