import { BaseService } from "@config/service/base.service";
import { Configuration } from "@config/configuration";
import { ApiError } from "@config/exception/api-error";
import { Entity } from "@module/repository";
import { InjectRepository } from "@module/repository/common/repository";
import { BaseTransaction } from "@module/repository/common/base-transaction.interface";
import { InjectTransaction } from "@module/repository/common/transaction";
import { Injectable, OnApplicationBootstrap } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import { User, UserRole } from "../entities/user.entity";
import { UserRepository } from "../repository/user-repository.interface";
import { CreateUserDto } from "../dto/create-user.dto";
import { User as UserEntity } from "@module/user/entities/user.entity";
import { GetManyQuery, GetPageQuery } from "@common/constant";
import { QueryCondition } from "@module/repository/common/base-repository.interface";
import bcrypt from "bcryptjs";
import { LoginDto } from "../dto/login.dto";
import { RegisterDto } from "../dto/register.dto";

@Injectable()
export class UserService
    extends BaseService<User, UserRepository>
    implements OnApplicationBootstrap
{
    constructor(
        @InjectRepository(Entity.USERS)
        private readonly userRepository: UserRepository,
        @InjectTransaction()
        private readonly userTransaction: BaseTransaction,
        private readonly jwtService: JwtService,
        private readonly configService: ConfigService<Configuration>,
    ) {
        super(userRepository, {
            notFoundCode: "error-user-not-found",
            transaction: userTransaction,
        });
    }

    async onApplicationBootstrap() {
        // Tạo mặc định tài khoản admin/admin khi khởi động (SQL users)
        const existed = await this.userRepository.findByEmail("admin");
        if (!existed) {
            const password_hash = await bcrypt.hash("admin", 10);
            await this.userRepository.create({
                email: "admin",
                password_hash,
                full_name: "Administrator",
                role: UserRole.ADMIN,
                is_active: true,
            });
        }
    }

    async create(user: UserEntity, dto: CreateUserDto): Promise<User> {
        const existingUser = await this.userRepository.findByEmail(dto.email);
        if (existingUser) {
            throw ApiError.BadRequest("error-user-email-exists");
        }

        return super.create(user, dto);
    }

    async updateById(
        user: UserEntity,
        id: string,
        update: Partial<User>,
    ): Promise<User> {
        const existingUser = await this.userRepository.findById(id);
        if (!existingUser) {
            throw ApiError.NotFound("error-user-not-found");
        }

        // Kiểm tra email trùng lặp nếu có thay đổi email
        if (update.email && update.email !== existingUser.email) {
            const emailExists = await this.userRepository.findByEmail(
                update.email,
            );
            if (emailExists) {
                throw ApiError.BadRequest("error-user-email-exists");
            }
        }

        return super.updateById(user, id, update);
    }

    async getMany(
        user: UserEntity,
        conditions: QueryCondition<User>,
        query: GetManyQuery<User>,
    ): Promise<User[]> {
        return super.getMany(user, conditions, query);
    }

    async getPage(
        user: UserEntity,
        conditions: QueryCondition<User>,
        query: GetPageQuery<User>,
    ): Promise<any> {
        return super.getPage(user, conditions, query);
    }

    async register(dto: RegisterDto) {
        const existed = await this.userRepository.findByEmail(dto.email);
        if (existed) {
            throw ApiError.BadRequest("error-user-email-exists");
        }
        const password_hash = await bcrypt.hash(dto.password, 10);
        const user = await this.userRepository.create({
            email: dto.email,
            password_hash,
            full_name: dto.full_name,
            phone: dto.phone,
            avatar_url: dto.avatar_url,
            role: dto.role || UserRole.STAFF,
            is_active: true,
        });
        // Không trả password_hash
        const { password_hash: _, ...safe } = user as any;
        return safe;
    }

    async login(dto: LoginDto) {
        const user = await this.userRepository.findByEmail(dto.email);
        if (!user || !user.password_hash) {
            return null;
        }
        const match = await bcrypt.compare(dto.password, user.password_hash);
        if (!match) {
            return null;
        }

        const { password_hash: _, ...safe } = user as any;

        // Tạo access token đơn giản cho SQL user
        const { secret } = this.configService.get("jwt", {
            infer: true,
        });
        const payload = {
            sub: user._id,
            email: user.email,
            role: user.role,
            source: "sql-user",
        };
        const accessToken = await this.jwtService.signAsync(payload, {
            secret,
            // Không thiết lập expiresIn -> token không có hạn sử dụng (chỉ hết hạn khi đổi secret)
        });

        return {
            user: safe,
            accessToken,
        };
    }
}
