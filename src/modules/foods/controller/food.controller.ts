import { BaseControllerFactory } from "@config/controller/base-controller-factory";
import { FoodService } from "../services/food.service";
import { Food } from "../entities/food.entity";
import { CreateFoodDto } from "../dto/create-food.dto";
import { UpdateFoodDto } from "../dto/update-food.dto";
import { ConditionFoodDto } from "../dto/condition-food.dto";
import { Controller } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { SystemRole } from "@module/user/common/constant";

@Controller("foods")
@ApiTags("Foods")
export class FoodController extends BaseControllerFactory<Food>(
    Food,
    ConditionFoodDto,
    CreateFoodDto,
    UpdateFoodDto,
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
    constructor(private readonly foodService: FoodService) {
        super(foodService);
    }
}
