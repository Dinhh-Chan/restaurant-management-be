import { Module } from "@nestjs/common";
import { SequelizeModule } from "@nestjs/sequelize";
import { TableMergeController } from "./controller/table-merge.controller";
import { TableMergeService } from "./services/table-merge.service";
import { TableMergeRepositoryImpl } from "./repository/table-merge.repository";
import { TableMerge } from "./entities/table-merge.entity";
import { RepositoryProvider } from "@module/repository/common/repository";
import { TransactionProvider } from "@module/repository/common/transaction";
import { SqlTransaction } from "@module/repository/sequelize/sql.transaction";
import { Entity } from "@module/repository";
import { BusinessesModule } from "../businesses/businesses.module";
import { TablesModule } from "../tables/tables.module";
import { UsersModule } from "../users/users.module";

@Module({
    imports: [
        SequelizeModule.forFeature([TableMerge]),
        BusinessesModule,
        TablesModule,
        UsersModule,
    ],
    controllers: [TableMergeController],
    providers: [
        TableMergeService,
        RepositoryProvider(Entity.TABLE_MERGES, TableMergeRepositoryImpl),
        TransactionProvider(SqlTransaction),
    ],
    exports: [TableMergeService],
})
export class TableMergesModule {}
