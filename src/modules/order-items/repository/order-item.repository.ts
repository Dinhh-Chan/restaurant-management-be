import { SqlRepository } from "@module/repository/sequelize/sql.repository";
import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { ModelCtor } from "sequelize-typescript";
import { OrderItem } from "../entities/order-item.entity";
import { OrderItemRepository } from "./order-item-repository.interface";

@Injectable()
export class OrderItemRepositoryImpl
    extends SqlRepository<OrderItem>
    implements OrderItemRepository
{
    constructor(
        @InjectModel(OrderItem)
        private readonly orderItemModel: ModelCtor<OrderItem>,
    ) {
        super(orderItemModel);
    }
}
