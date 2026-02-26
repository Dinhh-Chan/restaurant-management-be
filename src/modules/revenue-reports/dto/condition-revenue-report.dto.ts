import { PartialType } from "@nestjs/swagger";
import { RevenueReport } from "../entities/revenue-report.entity";

export class ConditionRevenueReportDto extends PartialType(RevenueReport) {}
