import { BaseControllerFactory } from "@config/controller/base-controller-factory";
import { OrderService } from "../services/order.service";
import { Order } from "../entities/order.entity";
import { CreateOrderDto } from "../dto/create-order.dto";
import { UpdateOrderDto } from "../dto/update-order.dto";
import { ConditionOrderDto } from "../dto/condition-order.dto";
import { Controller } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { SystemRole } from "@module/user/common/constant";

@Controller("orders")
@ApiTags("Orders")
export class OrderController extends BaseControllerFactory<Order>(
    Order,
    ConditionOrderDto,
    CreateOrderDto,
    UpdateOrderDto,
    {
        authorize: true,
        routes: {
            create: {
                roles: [SystemRole.ADMIN, SystemRole.USER],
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
                roles: [SystemRole.ADMIN, SystemRole.USER],
            },
            deleteById: {
                roles: [SystemRole.ADMIN],
            },
        },
    },
) {
    constructor(private readonly orderService: OrderService) {
        super(orderService);
    }
}
