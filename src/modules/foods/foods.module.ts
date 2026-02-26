import { Module } from "@nestjs/common";
import { SequelizeModule } from "@nestjs/sequelize";
import { FoodController } from "./controller/food.controller";
import { FoodService } from "./services/food.service";
import { FoodRepositoryImpl } from "./repository/food.repository";
import { Food } from "./entities/food.entity";
import { RepositoryProvider } from "@module/repository/common/repository";
import { TransactionProvider } from "@module/repository/common/transaction";
import { SqlTransaction } from "@module/repository/sequelize/sql.transaction";
import { Entity } from "@module/repository";
import { FoodCategoriesModule } from "../food-categories/food-categories.module";
import { BusinessesModule } from "../businesses/businesses.module";

@Module({
    imports: [
        SequelizeModule.forFeature([Food]),
        FoodCategoriesModule,
        BusinessesModule,
    ],
    controllers: [FoodController],
    providers: [
        FoodService,
        RepositoryProvider(Entity.FOODS, FoodRepositoryImpl),
        TransactionProvider(SqlTransaction),
    ],
    exports: [FoodService],
})
export class FoodsModule {}
