import { BaseControllerFactory } from "@config/controller/base-controller-factory";
import { TableTransferService } from "../services/table-transfer.service";
import { TableTransfer } from "../entities/table-transfer.entity";
import { CreateTableTransferDto } from "../dto/create-table-transfer.dto";
import { UpdateTableTransferDto } from "../dto/update-table-transfer.dto";
import { ConditionTableTransferDto } from "../dto/condition-table-transfer.dto";
import { Controller } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { SystemRole } from "@module/user/common/constant";

@Controller("table-transfers")
@ApiTags("Table Transfers")
export class TableTransferController extends BaseControllerFactory<TableTransfer>(
    TableTransfer,
    ConditionTableTransferDto,
    CreateTableTransferDto,
    UpdateTableTransferDto,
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
    constructor(
        private readonly tableTransferService: TableTransferService,
    ) {
        super(tableTransferService);
    }
}
