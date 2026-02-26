import { SqlRepository } from "@module/repository/sequelize/sql.repository";
import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { ModelCtor } from "sequelize-typescript";
import { RevenueReport } from "../entities/revenue-report.entity";
import { RevenueReportRepository } from "./revenue-report-repository.interface";

@Injectable()
export class RevenueReportRepositoryImpl
    extends SqlRepository<RevenueReport>
    implements RevenueReportRepository
{
    constructor(
        @InjectModel(RevenueReport)
        private readonly revenueReportModel: ModelCtor<RevenueReport>,
    ) {
        super(revenueReportModel);
    }
}
