import { BaseControllerFactory } from "@config/controller/base-controller-factory";
import { RevenueReportService } from "../services/revenue-report.service";
import { RevenueReport } from "../entities/revenue-report.entity";
import { CreateRevenueReportDto } from "../dto/create-revenue-report.dto";
import { UpdateRevenueReportDto } from "../dto/update-revenue-report.dto";
import { ConditionRevenueReportDto } from "../dto/condition-revenue-report.dto";
import { Controller } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { SystemRole } from "@module/user/common/constant";

@Controller("revenue-reports")
@ApiTags("Revenue Reports")
export class RevenueReportController extends BaseControllerFactory<RevenueReport>(
    RevenueReport,
    ConditionRevenueReportDto,
    CreateRevenueReportDto,
    UpdateRevenueReportDto,
    {
        authorize: true,
        routes: {
            create: {
                roles: [SystemRole.ADMIN],
            },
            getById: {
                roles: [SystemRole.ADMIN, SystemRole.USER],
            },
            getMany: {
                roles: [SystemRole.ADMIN, SystemRole.USER],
            },
            getPage: {
                roles: [SystemRole.ADMIN, SystemRole.USER],
            },
            updateById: {
                roles: [SystemRole.ADMIN],
            },
            deleteById: {
                roles: [SystemRole.ADMIN],
            },
        },
    },
) {
    constructor(
        private readonly revenueReportService: RevenueReportService,
    ) {
        super(revenueReportService);
    }
}
