import { BaseRepository } from "@module/repository/common/base-repository.interface";
import { User } from "../entities/user.entity";
import { CommonQueryDto } from "@common/dto/common-query.dto";

export interface UserRepository extends BaseRepository<User> {
    findByEmail(email: string): Promise<User | null>;
    findById(id: string): Promise<User | null>;
    findAll(
        conditions: any,
        commonQuery: CommonQueryDto<User>,
    ): Promise<User[]>;
}
