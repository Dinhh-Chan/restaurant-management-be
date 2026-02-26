import { Module } from "@nestjs/common";
import { SequelizeModule } from "@nestjs/sequelize";
import { TableController } from "./controller/table.controller";
import { TableService } from "./services/table.service";
import { TableRepositoryImpl } from "./repository/table.repository";
import { Table } from "./entities/table.entity";
import { RepositoryProvider } from "@module/repository/common/repository";
import { TransactionProvider } from "@module/repository/common/transaction";
import { SqlTransaction } from "@module/repository/sequelize/sql.transaction";
import { Entity } from "@module/repository";
import { BusinessesModule } from "../businesses/businesses.module";

@Module({
    imports: [SequelizeModule.forFeature([Table]), BusinessesModule],
    controllers: [TableController],
    providers: [
        TableService,
        RepositoryProvider(Entity.TABLES, TableRepositoryImpl),
        TransactionProvider(SqlTransaction),
    ],
    exports: [TableService],
})
export class TablesModule {}
