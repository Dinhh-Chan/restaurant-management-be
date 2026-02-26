import { Module } from "@nestjs/common";
import { SequelizeModule } from "@nestjs/sequelize";
import { OrderController } from "./controller/order.controller";
import { OrderService } from "./services/order.service";
import { OrderRepositoryImpl } from "./repository/order.repository";
import { Order } from "./entities/order.entity";
import { RepositoryProvider } from "@module/repository/common/repository";
import { TransactionProvider } from "@module/repository/common/transaction";
import { SqlTransaction } from "@module/repository/sequelize/sql.transaction";
import { Entity } from "@module/repository";
import { BusinessesModule } from "../businesses/businesses.module";
import { TablesModule } from "../tables/tables.module";
import { UsersModule } from "../users/users.module";

@Module({
    imports: [
        SequelizeModule.forFeature([Order]),
        BusinessesModule,
        TablesModule,
        UsersModule,
    ],
    controllers: [OrderController],
    providers: [
        OrderService,
        RepositoryProvider(Entity.ORDERS, OrderRepositoryImpl),
        TransactionProvider(SqlTransaction),
    ],
    exports: [OrderService],
})
export class OrdersModule {}
