import { BaseRepository } from "@module/repository/common/base-repository.interface";
import { FoodCategory } from "../entities/food-category.entity";

export interface FoodCategoryRepository
    extends BaseRepository<FoodCategory> {}
