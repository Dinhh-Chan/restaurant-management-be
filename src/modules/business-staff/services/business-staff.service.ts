import { BaseService } from "@config/service/base.service";
import { Entity } from "@module/repository";
import { InjectRepository } from "@module/repository/common/repository";
import { BaseTransaction } from "@module/repository/common/base-transaction.interface";
import { InjectTransaction } from "@module/repository/common/transaction";
import { Injectable } from "@nestjs/common";
import { BusinessStaff } from "../entities/business-staff.entity";
import { BusinessStaffRepository } from "../repository/business-staff-repository.interface";
import { User as UserEntity } from "@module/user/entities/user.entity";
import { GetManyQuery, GetPageQuery } from "@common/constant";
import { QueryCondition } from "@module/repository/common/base-repository.interface";

@Injectable()
export class BusinessStaffService extends BaseService<
    BusinessStaff,
    BusinessStaffRepository
> {
    constructor(
        @InjectRepository(Entity.BUSINESS_STAFF)
        private readonly businessStaffRepository: BusinessStaffRepository,
        @InjectTransaction()
        private readonly businessStaffTransaction: BaseTransaction,
    ) {
        super(businessStaffRepository, {
            notFoundCode: "error-business-staff-not-found",
            transaction: businessStaffTransaction,
        });
    }

    async getMany(
        user: UserEntity,
        conditions: QueryCondition<BusinessStaff>,
        query: GetManyQuery<BusinessStaff>,
    ): Promise<BusinessStaff[]> {
        return super.getMany(user, conditions, query);
    }

    async getPage(
        user: UserEntity,
        conditions: QueryCondition<BusinessStaff>,
        query: GetPageQuery<BusinessStaff>,
    ): Promise<any> {
        return super.getPage(user, conditions, query);
    }
}
