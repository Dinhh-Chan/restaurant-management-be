import { Module } from "@nestjs/common";
import { SequelizeModule } from "@nestjs/sequelize";
import { FoodCategoryController } from "./controller/food-category.controller";
import { FoodCategoryService } from "./services/food-category.service";
import { FoodCategoryRepositoryImpl } from "./repository/food-category.repository";
import { FoodCategory } from "./entities/food-category.entity";
import { RepositoryProvider } from "@module/repository/common/repository";
import { TransactionProvider } from "@module/repository/common/transaction";
import { SqlTransaction } from "@module/repository/sequelize/sql.transaction";
import { Entity } from "@module/repository";
import { BusinessesModule } from "../businesses/businesses.module";

@Module({
    imports: [SequelizeModule.forFeature([FoodCategory]), BusinessesModule],
    controllers: [FoodCategoryController],
    providers: [
        FoodCategoryService,
        RepositoryProvider(
            Entity.FOOD_CATEGORIES,
            FoodCategoryRepositoryImpl,
        ),
        TransactionProvider(SqlTransaction),
    ],
    exports: [FoodCategoryService],
})
export class FoodCategoriesModule {}
