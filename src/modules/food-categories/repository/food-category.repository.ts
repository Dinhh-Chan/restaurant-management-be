import { SqlRepository } from "@module/repository/sequelize/sql.repository";
import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { ModelCtor } from "sequelize-typescript";
import { FoodCategory } from "../entities/food-category.entity";
import { FoodCategoryRepository } from "./food-category-repository.interface";

@Injectable()
export class FoodCategoryRepositoryImpl
    extends SqlRepository<FoodCategory>
    implements FoodCategoryRepository
{
    constructor(
        @InjectModel(FoodCategory)
        private readonly foodCategoryModel: ModelCtor<FoodCategory>,
    ) {
        super(foodCategoryModel);
    }
}
