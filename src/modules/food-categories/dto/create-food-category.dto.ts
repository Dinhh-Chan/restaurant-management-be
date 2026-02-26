import { OmitType } from "@nestjs/swagger";
import { FoodCategory } from "../entities/food-category.entity";

export class CreateFoodCategoryDto extends OmitType(FoodCategory, ["_id"]) {}
