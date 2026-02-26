import { BaseControllerFactory } from "@config/controller/base-controller-factory";
import { UserService } from "../services/user.service";
import { User } from "../entities/user.entity";
import { CreateUserDto } from "../dto/create-user.dto";
import { UpdateUserDto } from "../dto/update-user.dto";
import { ConditionUserDto } from "../dto/condition-user.dto";
import { Controller } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { SystemRole } from "@module/user/common/constant";

@Controller("users")
@ApiTags("Users")
export class UserController extends BaseControllerFactory<User>(
    User,
    ConditionUserDto,
    CreateUserDto,
    UpdateUserDto,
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
    constructor(private readonly userService: UserService) {
        super(userService);
    }
}
