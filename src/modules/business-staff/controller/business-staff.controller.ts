import { BaseControllerFactory } from "@config/controller/base-controller-factory";
import { BusinessStaffService } from "../services/business-staff.service";
import { BusinessStaff } from "../entities/business-staff.entity";
import { CreateBusinessStaffDto } from "../dto/create-business-staff.dto";
import { UpdateBusinessStaffDto } from "../dto/update-business-staff.dto";
import { ConditionBusinessStaffDto } from "../dto/condition-business-staff.dto";
import { Controller } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { SystemRole } from "@module/user/common/constant";

@Controller("business-staff")
@ApiTags("Business Staff")
export class BusinessStaffController extends BaseControllerFactory<BusinessStaff>(
    BusinessStaff,
    ConditionBusinessStaffDto,
    CreateBusinessStaffDto,
    UpdateBusinessStaffDto,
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
    constructor(private readonly businessStaffService: BusinessStaffService) {
        super(businessStaffService);
    }
}
