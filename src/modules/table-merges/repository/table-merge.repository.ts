import { SqlRepository } from "@module/repository/sequelize/sql.repository";
import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { ModelCtor } from "sequelize-typescript";
import { TableMerge } from "../entities/table-merge.entity";
import { TableMergeRepository } from "./table-merge-repository.interface";

@Injectable()
export class TableMergeRepositoryImpl
    extends SqlRepository<TableMerge>
    implements TableMergeRepository
{
    constructor(
        @InjectModel(TableMerge)
        private readonly tableMergeModel: ModelCtor<TableMerge>,
    ) {
        super(tableMergeModel);
    }
}
