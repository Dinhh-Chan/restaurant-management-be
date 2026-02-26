import { Module } from "@nestjs/common";
import { SequelizeModule } from "@nestjs/sequelize";
import { TableTransferController } from "./controller/table-transfer.controller";
import { TableTransferService } from "./services/table-transfer.service";
import { TableTransferRepositoryImpl } from "./repository/table-transfer.repository";
import { TableTransfer } from "./entities/table-transfer.entity";
import { RepositoryProvider } from "@module/repository/common/repository";
import { TransactionProvider } from "@module/repository/common/transaction";
import { SqlTransaction } from "@module/repository/sequelize/sql.transaction";
import { Entity } from "@module/repository";
import { OrdersModule } from "../orders/orders.module";
import { TablesModule } from "../tables/tables.module";
import { UsersModule } from "../users/users.module";

@Module({
    imports: [
        SequelizeModule.forFeature([TableTransfer]),
        OrdersModule,
        TablesModule,
        UsersModule,
    ],
    controllers: [TableTransferController],
    providers: [
        TableTransferService,
        RepositoryProvider(
            Entity.TABLE_TRANSFERS,
            TableTransferRepositoryImpl,
        ),
        TransactionProvider(SqlTransaction),
    ],
    exports: [TableTransferService],
})
export class TableTransfersModule {}
