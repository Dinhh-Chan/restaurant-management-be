import { BaseControllerFactory } from "@config/controller/base-controller-factory";
import { FoodCategoryService } from "../services/food-category.service";
import { FoodCategory } from "../entities/food-category.entity";
import { CreateFoodCategoryDto } from "../dto/create-food-category.dto";
import { UpdateFoodCategoryDto } from "../dto/update-food-category.dto";
import { ConditionFoodCategoryDto } from "../dto/condition-food-category.dto";
import { Controller } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { SystemRole } from "@module/user/common/constant";

@Controller("food-categories")
@ApiTags("Food Categories")
export class FoodCategoryController extends BaseControllerFactory<FoodCategory>(
    FoodCategory,
    ConditionFoodCategoryDto,
    CreateFoodCategoryDto,
    UpdateFoodCategoryDto,
    {
        authorize: true,
        routes: {
            create: {
                roles: [SystemRole.ADMIN],
            },
            getById: {
                roles: [SystemRole.ADMIN, SystemRole.USER],
            },
            getMany: {
                roles: [SystemRole.ADMIN, SystemRole.USER],
            },
            getPage: {
                roles: [SystemRole.ADMIN, SystemRole.USER],
            },
            updateById: {
                roles: [SystemRole.ADMIN],
            },
            deleteById: {
                roles: [SystemRole.ADMIN],
            },
        },
    },
) {
    constructor(
        private readonly foodCategoryService: FoodCategoryService,
    ) {
        super(foodCategoryService);
    }
}
