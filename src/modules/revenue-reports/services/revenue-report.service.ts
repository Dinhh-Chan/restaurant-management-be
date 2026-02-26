import { BaseService } from "@config/service/base.service";
import { Entity } from "@module/repository";
import { InjectRepository } from "@module/repository/common/repository";
import { BaseTransaction } from "@module/repository/common/base-transaction.interface";
import { InjectTransaction } from "@module/repository/common/transaction";
import { Injectable } from "@nestjs/common";
import { RevenueReport } from "../entities/revenue-report.entity";
import { RevenueReportRepository } from "../repository/revenue-report-repository.interface";
import { User as UserEntity } from "@module/user/entities/user.entity";
import { GetManyQuery, GetPageQuery } from "@common/constant";
import { QueryCondition } from "@module/repository/common/base-repository.interface";

@Injectable()
export class RevenueReportService extends BaseService<
    RevenueReport,
    RevenueReportRepository
> {
    constructor(
        @InjectRepository(Entity.REVENUE_REPORTS)
        private readonly revenueReportRepository: RevenueReportRepository,
        @InjectTransaction()
        private readonly revenueReportTransaction: BaseTransaction,
    ) {
        super(revenueReportRepository, {
            notFoundCode: "error-revenue-report-not-found",
            transaction: revenueReportTransaction,
        });
    }

    async getMany(
        user: UserEntity,
        conditions: QueryCondition<RevenueReport>,
        query: GetManyQuery<RevenueReport>,
    ): Promise<RevenueReport[]> {
        return super.getMany(user, conditions, query);
    }

    async getPage(
        user: UserEntity,
        conditions: QueryCondition<RevenueReport>,
        query: GetPageQuery<RevenueReport>,
    ): Promise<any> {
        return super.getPage(user, conditions, query);
    }
}
