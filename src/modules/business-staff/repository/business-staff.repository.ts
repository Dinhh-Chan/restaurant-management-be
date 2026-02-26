import { SqlRepository } from "@module/repository/sequelize/sql.repository";
import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { ModelCtor } from "sequelize-typescript";
import { BusinessStaff } from "../entities/business-staff.entity";
import { BusinessStaffRepository } from "./business-staff-repository.interface";

@Injectable()
export class BusinessStaffRepositoryImpl
    extends SqlRepository<BusinessStaff>
    implements BusinessStaffRepository
{
    constructor(
        @InjectModel(BusinessStaff)
        private readonly businessStaffModel: ModelCtor<BusinessStaff>,
    ) {
        super(businessStaffModel);
    }
}
