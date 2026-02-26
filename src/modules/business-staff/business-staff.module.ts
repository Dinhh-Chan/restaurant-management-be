import { Module } from "@nestjs/common";
import { SequelizeModule } from "@nestjs/sequelize";
import { BusinessStaffController } from "./controller/business-staff.controller";
import { BusinessStaffService } from "./services/business-staff.service";
import { BusinessStaffRepositoryImpl } from "./repository/business-staff.repository";
import { BusinessStaff } from "./entities/business-staff.entity";
import { RepositoryProvider } from "@module/repository/common/repository";
import { TransactionProvider } from "@module/repository/common/transaction";
import { SqlTransaction } from "@module/repository/sequelize/sql.transaction";
import { Entity } from "@module/repository";
import { BusinessesModule } from "../businesses/businesses.module";
import { UsersModule } from "../users/users.module";

@Module({
    imports: [
        SequelizeModule.forFeature([BusinessStaff]),
        BusinessesModule,
        UsersModule,
    ],
    controllers: [BusinessStaffController],
    providers: [
        BusinessStaffService,
        RepositoryProvider(
            Entity.BUSINESS_STAFF,
            BusinessStaffRepositoryImpl,
        ),
        TransactionProvider(SqlTransaction),
    ],
    exports: [BusinessStaffService],
})
export class BusinessStaffModule {}
