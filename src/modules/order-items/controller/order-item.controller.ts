import { BaseControllerFactory } from "@config/controller/base-controller-factory";
import { OrderItemService } from "../services/order-item.service";
import { OrderItem } from "../entities/order-item.entity";
import { CreateOrderItemDto } from "../dto/create-order-item.dto";
import { UpdateOrderItemDto } from "../dto/update-order-item.dto";
import { ConditionOrderItemDto } from "../dto/condition-order-item.dto";
import { Controller } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { SystemRole } from "@module/user/common/constant";

@Controller("order-items")
@ApiTags("Order Items")
export class OrderItemController extends BaseControllerFactory<OrderItem>(
    OrderItem,
    ConditionOrderItemDto,
    CreateOrderItemDto,
    UpdateOrderItemDto,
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
    constructor(private readonly orderItemService: OrderItemService) {
        super(orderItemService);
    }
}
