import { BaseRepository } from "@module/repository/common/base-repository.interface";
import { Food } from "../entities/food.entity";

export interface FoodRepository extends BaseRepository<Food> {}
