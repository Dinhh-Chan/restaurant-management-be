import { Module } from "@nestjs/common";
import { SequelizeModule } from "@nestjs/sequelize";
import { JwtModule } from "@nestjs/jwt";
import { UserController } from "./controller/user.controller";
import { UsersAuthController } from "./controller/users-auth.controller";
import { UserService } from "./services/user.service";
import { UserRepositoryImpl } from "./repository/user.repository";
import { User } from "./entities/user.entity";
import { RepositoryProvider } from "@module/repository/common/repository";
import { TransactionProvider } from "@module/repository/common/transaction";
import { SqlTransaction } from "@module/repository/sequelize/sql.transaction";
import { Entity } from "@module/repository";

@Module({
    imports: [SequelizeModule.forFeature([User]), JwtModule.register({})],
    controllers: [UserController, UsersAuthController],
    providers: [
        UserService,
        RepositoryProvider(Entity.USERS, UserRepositoryImpl),
        TransactionProvider(SqlTransaction),
    ],
    exports: [UserService],
})
export class UsersModule {}
