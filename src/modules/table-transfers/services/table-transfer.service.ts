import { BaseService } from "@config/service/base.service";
import { Entity } from "@module/repository";
import { InjectRepository } from "@module/repository/common/repository";
import { BaseTransaction } from "@module/repository/common/base-transaction.interface";
import { InjectTransaction } from "@module/repository/common/transaction";
import { Injectable } from "@nestjs/common";
import { TableTransfer } from "../entities/table-transfer.entity";
import { TableTransferRepository } from "../repository/table-transfer-repository.interface";
import { User as UserEntity } from "@module/user/entities/user.entity";
import { GetManyQuery, GetPageQuery } from "@common/constant";
import { QueryCondition } from "@module/repository/common/base-repository.interface";

@Injectable()
export class TableTransferService extends BaseService<
    TableTransfer,
    TableTransferRepository
> {
    constructor(
        @InjectRepository(Entity.TABLE_TRANSFERS)
        private readonly tableTransferRepository: TableTransferRepository,
        @InjectTransaction()
        private readonly tableTransferTransaction: BaseTransaction,
    ) {
        super(tableTransferRepository, {
            notFoundCode: "error-table-transfer-not-found",
            transaction: tableTransferTransaction,
        });
    }

    async getMany(
        user: UserEntity,
        conditions: QueryCondition<TableTransfer>,
        query: GetManyQuery<TableTransfer>,
    ): Promise<TableTransfer[]> {
        return super.getMany(user, conditions, query);
    }

    async getPage(
        user: UserEntity,
        conditions: QueryCondition<TableTransfer>,
        query: GetPageQuery<TableTransfer>,
    ): Promise<any> {
        return super.getPage(user, conditions, query);
    }
}
