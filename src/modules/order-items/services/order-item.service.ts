import { BaseService } from "@config/service/base.service";
import { Entity } from "@module/repository";
import { InjectRepository } from "@module/repository/common/repository";
import { BaseTransaction } from "@module/repository/common/base-transaction.interface";
import { InjectTransaction } from "@module/repository/common/transaction";
import { Injectable } from "@nestjs/common";
import { OrderItem } from "../entities/order-item.entity";
import { OrderItemRepository } from "../repository/order-item-repository.interface";
import { User as UserEntity } from "@module/user/entities/user.entity";
import { GetManyQuery, GetPageQuery } from "@common/constant";
import { QueryCondition } from "@module/repository/common/base-repository.interface";

@Injectable()
export class OrderItemService extends BaseService<
    OrderItem,
    OrderItemRepository
> {
    constructor(
        @InjectRepository(Entity.ORDER_ITEMS)
        private readonly orderItemRepository: OrderItemRepository,
        @InjectTransaction()
        private readonly orderItemTransaction: BaseTransaction,
    ) {
        super(orderItemRepository, {
            notFoundCode: "error-order-item-not-found",
            transaction: orderItemTransaction,
        });
    }

    async getMany(
        user: UserEntity,
        conditions: QueryCondition<OrderItem>,
        query: GetManyQuery<OrderItem>,
    ): Promise<OrderItem[]> {
        return super.getMany(user, conditions, query);
    }

    async getPage(
        user: UserEntity,
        conditions: QueryCondition<OrderItem>,
        query: GetPageQuery<OrderItem>,
    ): Promise<any> {
        return super.getPage(user, conditions, query);
    }
}
