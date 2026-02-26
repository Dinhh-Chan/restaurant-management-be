import { BaseControllerFactory } from "@config/controller/base-controller-factory";
import { TableMergeService } from "../services/table-merge.service";
import { TableMerge } from "../entities/table-merge.entity";
import { CreateTableMergeDto } from "../dto/create-table-merge.dto";
import { UpdateTableMergeDto } from "../dto/update-table-merge.dto";
import { ConditionTableMergeDto } from "../dto/condition-table-merge.dto";
import { Controller } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { SystemRole } from "@module/user/common/constant";

@Controller("table-merges")
@ApiTags("Table Merges")
export class TableMergeController extends BaseControllerFactory<TableMerge>(
    TableMerge,
    ConditionTableMergeDto,
    CreateTableMergeDto,
    UpdateTableMergeDto,
    {
        authorize: true,
        routes: {
            create: {
                roles: [SystemRole.ADMIN, SystemRole.USER],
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
                roles: [SystemRole.ADMIN, SystemRole.USER],
            },
            deleteById: {
                roles: [SystemRole.ADMIN],
            },
        },
    },
) {
    constructor(private readonly tableMergeService: TableMergeService) {
        super(tableMergeService);
    }
}
