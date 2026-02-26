import { BaseService } from "@config/service/base.service";
import { Entity } from "@module/repository";
import { InjectRepository } from "@module/repository/common/repository";
import { BaseTransaction } from "@module/repository/common/base-transaction.interface";
import { InjectTransaction } from "@module/repository/common/transaction";
import { Injectable } from "@nestjs/common";
import { FoodCategory } from "../entities/food-category.entity";
import { FoodCategoryRepository } from "../repository/food-category-repository.interface";
import { User as UserEntity } from "@module/user/entities/user.entity";
import { GetManyQuery, GetPageQuery } from "@common/constant";
import { QueryCondition } from "@module/repository/common/base-repository.interface";

@Injectable()
export class FoodCategoryService extends BaseService<
    FoodCategory,
    FoodCategoryRepository
> {
    constructor(
        @InjectRepository(Entity.FOOD_CATEGORIES)
        private readonly foodCategoryRepository: FoodCategoryRepository,
        @InjectTransaction()
        private readonly foodCategoryTransaction: BaseTransaction,
    ) {
        super(foodCategoryRepository, {
            notFoundCode: "error-food-category-not-found",
            transaction: foodCategoryTransaction,
        });
    }

    async getMany(
        user: UserEntity,
        conditions: QueryCondition<FoodCategory>,
        query: GetManyQuery<FoodCategory>,
    ): Promise<FoodCategory[]> {
        return super.getMany(user, conditions, query);
    }

    async getPage(
        user: UserEntity,
        conditions: QueryCondition<FoodCategory>,
        query: GetPageQuery<FoodCategory>,
    ): Promise<any> {
        return super.getPage(user, conditions, query);
    }
}
