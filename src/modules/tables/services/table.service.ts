import { BaseService } from "@config/service/base.service";
import { Entity } from "@module/repository";
import { InjectRepository } from "@module/repository/common/repository";
import { BaseTransaction } from "@module/repository/common/base-transaction.interface";
import { InjectTransaction } from "@module/repository/common/transaction";
import { Injectable } from "@nestjs/common";
import { Table } from "../entities/table.entity";
import { TableRepository } from "../repository/table-repository.interface";
import { User as UserEntity } from "@module/user/entities/user.entity";
import { GetManyQuery, GetPageQuery } from "@common/constant";
import { QueryCondition } from "@module/repository/common/base-repository.interface";

@Injectable()
export class TableService extends BaseService<Table, TableRepository> {
    constructor(
        @InjectRepository(Entity.TABLES)
        private readonly tableRepository: TableRepository,
        @InjectTransaction()
        private readonly tableTransaction: BaseTransaction,
    ) {
        super(tableRepository, {
            notFoundCode: "error-table-not-found",
            transaction: tableTransaction,
        });
    }

    async getMany(
        user: UserEntity,
        conditions: QueryCondition<Table>,
        query: GetManyQuery<Table>,
    ): Promise<Table[]> {
        return super.getMany(user, conditions, query);
    }

    async getPage(
        user: UserEntity,
        conditions: QueryCondition<Table>,
        query: GetPageQuery<Table>,
    ): Promise<any> {
        return super.getPage(user, conditions, query);
    }
}
