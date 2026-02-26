import { SqlRepository } from "@module/repository/sequelize/sql.repository";
import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { ModelCtor } from "sequelize-typescript";
import { Order } from "../entities/order.entity";
import { OrderRepository } from "./order-repository.interface";

@Injectable()
export class OrderRepositoryImpl
    extends SqlRepository<Order>
    implements OrderRepository
{
    constructor(
        @InjectModel(Order)
        private readonly orderModel: ModelCtor<Order>,
    ) {
        super(orderModel);
    }
}
