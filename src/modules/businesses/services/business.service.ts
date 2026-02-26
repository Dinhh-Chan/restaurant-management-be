import { BaseService } from "@config/service/base.service";
import { Entity } from "@module/repository";
import { InjectRepository } from "@module/repository/common/repository";
import { BaseTransaction } from "@module/repository/common/base-transaction.interface";
import { InjectTransaction } from "@module/repository/common/transaction";
import { Injectable } from "@nestjs/common";
import { Business } from "../entities/business.entity";
import { BusinessRepository } from "../repository/business-repository.interface";
import { User as UserEntity } from "@module/user/entities/user.entity";
import { GetManyQuery, GetPageQuery } from "@common/constant";
import { QueryCondition } from "@module/repository/common/base-repository.interface";

@Injectable()
export class BusinessService extends BaseService<
    Business,
    BusinessRepository
> {
    constructor(
        @InjectRepository(Entity.BUSINESSES)
        private readonly businessRepository: BusinessRepository,
        @InjectTransaction()
        private readonly businessTransaction: BaseTransaction,
    ) {
        super(businessRepository, {
            notFoundCode: "error-business-not-found",
            transaction: businessTransaction,
        });
    }

    async getMany(
        user: UserEntity,
        conditions: QueryCondition<Business>,
        query: GetManyQuery<Business>,
    ): Promise<Business[]> {
        return super.getMany(user, conditions, query);
    }

    async getPage(
        user: UserEntity,
        conditions: QueryCondition<Business>,
        query: GetPageQuery<Business>,
    ): Promise<any> {
        return super.getPage(user, conditions, query);
    }
}
