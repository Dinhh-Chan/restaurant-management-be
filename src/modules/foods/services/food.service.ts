import { BaseService } from "@config/service/base.service";
import { Entity } from "@module/repository";
import { InjectRepository } from "@module/repository/common/repository";
import { BaseTransaction } from "@module/repository/common/base-transaction.interface";
import { InjectTransaction } from "@module/repository/common/transaction";
import { Injectable } from "@nestjs/common";
import { Food } from "../entities/food.entity";
import { FoodRepository } from "../repository/food-repository.interface";
import { User as UserEntity } from "@module/user/entities/user.entity";
import { GetManyQuery, GetPageQuery } from "@common/constant";
import { QueryCondition } from "@module/repository/common/base-repository.interface";

@Injectable()
export class FoodService extends BaseService<Food, FoodRepository> {
    constructor(
        @InjectRepository(Entity.FOODS)
        private readonly foodRepository: FoodRepository,
        @InjectTransaction()
        private readonly foodTransaction: BaseTransaction,
    ) {
        super(foodRepository, {
            notFoundCode: "error-food-not-found",
            transaction: foodTransaction,
        });
    }

    async getMany(
        user: UserEntity,
        conditions: QueryCondition<Food>,
        query: GetManyQuery<Food>,
    ): Promise<Food[]> {
        return super.getMany(user, conditions, query);
    }

    async getPage(
        user: UserEntity,
        conditions: QueryCondition<Food>,
        query: GetPageQuery<Food>,
    ): Promise<any> {
        return super.getPage(user, conditions, query);
    }
}
