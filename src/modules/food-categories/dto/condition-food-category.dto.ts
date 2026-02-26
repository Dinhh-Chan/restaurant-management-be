import { PartialType } from "@nestjs/swagger";
import { FoodCategory } from "../entities/food-category.entity";

export class ConditionFoodCategoryDto extends PartialType(FoodCategory) {}
