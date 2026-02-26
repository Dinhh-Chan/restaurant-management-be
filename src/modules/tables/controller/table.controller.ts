import { BaseControllerFactory } from "@config/controller/base-controller-factory";
import { TableService } from "../services/table.service";
import { Table } from "../entities/table.entity";
import { CreateTableDto } from "../dto/create-table.dto";
import { UpdateTableDto } from "../dto/update-table.dto";
import { ConditionTableDto } from "../dto/condition-table.dto";
import { Controller } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { SystemRole } from "@module/user/common/constant";

@Controller("tables")
@ApiTags("Tables")
export class TableController extends BaseControllerFactory<Table>(
    Table,
    ConditionTableDto,
    CreateTableDto,
    UpdateTableDto,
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
    constructor(private readonly tableService: TableService) {
        super(tableService);
    }
}
