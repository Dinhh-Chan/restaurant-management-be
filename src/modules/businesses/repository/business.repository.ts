import { SqlRepository } from "@module/repository/sequelize/sql.repository";
import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { ModelCtor } from "sequelize-typescript";
import { Business } from "../entities/business.entity";
import { BusinessRepository } from "./business-repository.interface";

@Injectable()
export class BusinessRepositoryImpl
    extends SqlRepository<Business>
    implements BusinessRepository
{
    constructor(
        @InjectModel(Business)
        private readonly businessModel: ModelCtor<Business>,
    ) {
        super(businessModel);
    }
}
