import { OmitType } from "@nestjs/swagger";
import { RevenueReport } from "../entities/revenue-report.entity";

export class CreateRevenueReportDto extends OmitType(RevenueReport, ["_id"]) {}
