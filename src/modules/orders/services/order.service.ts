import { BaseService } from "@config/service/base.service";
import { Entity } from "@module/repository";
import { InjectRepository } from "@module/repository/common/repository";
import { BaseTransaction } from "@module/repository/common/base-transaction.interface";
import { InjectTransaction } from "@module/repository/common/transaction";
import { Injectable } from "@nestjs/common";
import { Order } from "../entities/order.entity";
import { OrderRepository } from "../repository/order-repository.interface";
import { User as UserEntity } from "@module/user/entities/user.entity";
import { GetManyQuery, GetPageQuery } from "@common/constant";
import { QueryCondition } from "@module/repository/common/base-repository.interface";

@Injectable()
export class OrderService extends BaseService<Order, OrderRepository> {
    constructor(
        @InjectRepository(Entity.ORDERS)
        private readonly orderRepository: OrderRepository,
        @InjectTransaction()
        private readonly orderTransaction: BaseTransaction,
    ) {
        super(orderRepository, {
            notFoundCode: "error-order-not-found",
            transaction: orderTransaction,
        });
    }

    async getMany(
        user: UserEntity,
        conditions: QueryCondition<Order>,
        query: GetManyQuery<Order>,
    ): Promise<Order[]> {
        return super.getMany(user, conditions, query);
    }

    async getPage(
        user: UserEntity,
        conditions: QueryCondition<Order>,
        query: GetPageQuery<Order>,
    ): Promise<any> {
        return super.getPage(user, conditions, query);
    }
}
