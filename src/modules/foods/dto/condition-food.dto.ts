import { PartialType } from "@nestjs/swagger";
import { Food } from "../entities/food.entity";

export class ConditionFoodDto extends PartialType(Food) {}
