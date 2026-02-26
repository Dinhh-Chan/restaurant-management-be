import { SqlRepository } from "@module/repository/sequelize/sql.repository";
import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { ModelCtor } from "sequelize-typescript";
import { Food } from "../entities/food.entity";
import { FoodRepository } from "./food-repository.interface";

@Injectable()
export class FoodRepositoryImpl
    extends SqlRepository<Food>
    implements FoodRepository
{
    constructor(
        @InjectModel(Food)
        private readonly foodModel: ModelCtor<Food>,
    ) {
        super(foodModel);
    }
}
