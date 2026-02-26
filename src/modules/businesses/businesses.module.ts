import { Module } from "@nestjs/common";
import { SequelizeModule } from "@nestjs/sequelize";
import { JwtModule } from "@nestjs/jwt";
import { BusinessController } from "./controller/business.controller";
import { BusinessService } from "./services/business.service";
import { BusinessRepositoryImpl } from "./repository/business.repository";
import { Business } from "./entities/business.entity";
import { RepositoryProvider } from "@module/repository/common/repository";
import { TransactionProvider } from "@module/repository/common/transaction";
import { SqlTransaction } from "@module/repository/sequelize/sql.transaction";
import { Entity } from "@module/repository";
import { UsersModule } from "../users/users.module";

@Module({
    imports: [
        SequelizeModule.forFeature([Business]),
        UsersModule,
        JwtModule.register({}),
    ],
    controllers: [BusinessController],
    providers: [
        BusinessService,
        RepositoryProvider(Entity.BUSINESSES, BusinessRepositoryImpl),
        TransactionProvider(SqlTransaction),
    ],
    exports: [BusinessService],
})
export class BusinessesModule {} 
