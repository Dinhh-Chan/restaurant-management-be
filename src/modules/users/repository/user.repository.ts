import { SqlRepository } from "@module/repository/sequelize/sql.repository";
import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { ModelCtor } from "sequelize-typescript";
import { User } from "../entities/user.entity";
import { UserRepository } from "./user-repository.interface";
import { CommonQueryDto } from "@common/dto/common-query.dto";

@Injectable()
export class UserRepositoryImpl
    extends SqlRepository<User>
    implements UserRepository
{
    constructor(
        @InjectModel(User)
        private readonly userModel: ModelCtor<User>,
    ) {
        super(userModel);
    }

    async findByEmail(email: string): Promise<User | null> {
        return await this.userModel.findOne({
            where: {
                email: email,
            },
        });
    }

    async findById(id: string): Promise<User | null> {
        return await this.userModel.findByPk(id);
    }

    async findAll(
        conditions: any,
        commonQuery: CommonQueryDto<User>,
    ): Promise<User[]> {
        return await this.userModel.findAll({
            where: conditions,
            ...commonQuery,
        });
    }
}
