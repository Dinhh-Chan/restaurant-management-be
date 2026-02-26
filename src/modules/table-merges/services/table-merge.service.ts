import { BaseService } from "@config/service/base.service";
import { Entity } from "@module/repository";
import { InjectRepository } from "@module/repository/common/repository";
import { BaseTransaction } from "@module/repository/common/base-transaction.interface";
import { InjectTransaction } from "@module/repository/common/transaction";
import { Injectable } from "@nestjs/common";
import { TableMerge } from "../entities/table-merge.entity";
import { TableMergeRepository } from "../repository/table-merge-repository.interface";
import { User as UserEntity } from "@module/user/entities/user.entity";
import { GetManyQuery, GetPageQuery } from "@common/constant";
import { QueryCondition } from "@module/repository/common/base-repository.interface";

@Injectable()
export class TableMergeService extends BaseService<
    TableMerge,
    TableMergeRepository
> {
    constructor(
        @InjectRepository(Entity.TABLE_MERGES)
        private readonly tableMergeRepository: TableMergeRepository,
        @InjectTransaction()
        private readonly tableMergeTransaction: BaseTransaction,
    ) {
        super(tableMergeRepository, {
            notFoundCode: "error-table-merge-not-found",
            transaction: tableMergeTransaction,
        });
    }

    async getMany(
        user: UserEntity,
        conditions: QueryCondition<TableMerge>,
        query: GetManyQuery<TableMerge>,
    ): Promise<TableMerge[]> {
        return super.getMany(user, conditions, query);
    }

    async getPage(
        user: UserEntity,
        conditions: QueryCondition<TableMerge>,
        query: GetPageQuery<TableMerge>,
    ): Promise<any> {
        return super.getPage(user, conditions, query);
    }
}
