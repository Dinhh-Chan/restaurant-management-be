import { Module } from "@nestjs/common";
import { SequelizeModule } from "@nestjs/sequelize";
import { OrderItemController } from "./controller/order-item.controller";
import { OrderItemService } from "./services/order-item.service";
import { OrderItemRepositoryImpl } from "./repository/order-item.repository";
import { OrderItem } from "./entities/order-item.entity";
import { RepositoryProvider } from "@module/repository/common/repository";
import { TransactionProvider } from "@module/repository/common/transaction";
import { SqlTransaction } from "@module/repository/sequelize/sql.transaction";
import { Entity } from "@module/repository";
import { OrdersModule } from "../orders/orders.module";
import { FoodsModule } from "../foods/foods.module";

@Module({
    imports: [
        SequelizeModule.forFeature([OrderItem]),
        OrdersModule,
        FoodsModule,
    ],
    controllers: [OrderItemController],
    providers: [
        OrderItemService,
        RepositoryProvider(Entity.ORDER_ITEMS, OrderItemRepositoryImpl),
        TransactionProvider(SqlTransaction),
    ],
    exports: [OrderItemService],
})
export class OrderItemsModule {}
