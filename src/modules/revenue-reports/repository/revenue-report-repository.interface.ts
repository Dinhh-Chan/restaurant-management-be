import { BaseRepository } from "@module/repository/common/base-repository.interface";
import { RevenueReport } from "../entities/revenue-report.entity";

export interface RevenueReportRepository
    extends BaseRepository<RevenueReport> {}
