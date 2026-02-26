import { Module } from "@nestjs/common";
import { SequelizeModule } from "@nestjs/sequelize";
import { RevenueReportController } from "./controller/revenue-report.controller";
import { RevenueReportService } from "./services/revenue-report.service";
import { RevenueReportRepositoryImpl } from "./repository/revenue-report.repository";
import { RevenueReport } from "./entities/revenue-report.entity";
import { RepositoryProvider } from "@module/repository/common/repository";
import { TransactionProvider } from "@module/repository/common/transaction";
import { SqlTransaction } from "@module/repository/sequelize/sql.transaction";
import { Entity } from "@module/repository";
import { BusinessesModule } from "../businesses/businesses.module";

@Module({
    imports: [
        SequelizeModule.forFeature([RevenueReport]),
        BusinessesModule,
    ],
    controllers: [RevenueReportController],
    providers: [
        RevenueReportService,
        RepositoryProvider(
            Entity.REVENUE_REPORTS,
            RevenueReportRepositoryImpl,
        ),
        TransactionProvider(SqlTransaction),
    ],
    exports: [RevenueReportService],
})
export class RevenueReportsModule {}
