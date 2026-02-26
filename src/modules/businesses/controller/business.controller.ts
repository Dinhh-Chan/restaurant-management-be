import { BaseControllerFactory } from "@config/controller/base-controller-factory";
import { BusinessService } from "../services/business.service";
import { Business } from "../entities/business.entity";
import { CreateBusinessDto } from "../dto/create-business.dto";
import { UpdateBusinessDto } from "../dto/update-business.dto";
import { ConditionBusinessDto } from "../dto/condition-business.dto";
import {
    Body,
    Controller,
    Get,
    Post,
    Req,
    UploadedFile,
    UseInterceptors,
} from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import {
    ApiListResponse,
    ApiRecordResponse,
} from "@common/decorator/api.decorator";
import { SystemRole } from "@module/user/common/constant";
import { AllowSystemRoles } from "@common/decorator/auth.decorator";
import { FileInterceptor } from "@nestjs/platform-express";
import { diskStorage } from "multer";
import * as fs from "fs";
import { extname } from "path";
import { Request } from "express";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
import { Configuration } from "@config/configuration";
import { GetManyQuery } from "@common/constant";
import { QueryCondition } from "@module/repository/common/base-repository.interface";

@Controller("businesses")
@ApiTags("Businesses")
export class BusinessController extends BaseControllerFactory<Business>(
    Business,
    ConditionBusinessDto,
    CreateBusinessDto,
    UpdateBusinessDto,
    {
        authorize: true,
        routes: {
            create: {
                roles: [SystemRole.ADMIN, SystemRole.BUSINESS_OWNER],
            },
            getById: {
                roles: [SystemRole.ADMIN, SystemRole.BUSINESS_OWNER],
            },
            getMany: {
                roles: [SystemRole.ADMIN, SystemRole.BUSINESS_OWNER],
            },
            getPage: {
                roles: [SystemRole.ADMIN, SystemRole.BUSINESS_OWNER],
            },
            updateById: {
                roles: [SystemRole.ADMIN, SystemRole.BUSINESS_OWNER],
            },
            deleteById: {
                roles: [SystemRole.ADMIN, SystemRole.BUSINESS_OWNER],
            },
        },
    },
) {
    constructor(
        private readonly businessService: BusinessService,
        private readonly jwtService: JwtService,
        private readonly configService: ConfigService<Configuration>,
    ) {
        super(businessService);
    }

    /**
     * Tạo business kèm upload logo (multipart/form-data)
     * Field file: "logo"
     */
    @Post("create-with-logo")
    @AllowSystemRoles(SystemRole.ADMIN)
    @UseInterceptors(
        FileInterceptor("logo", {
            storage: diskStorage({
                destination: (req, file, cb) => {
                    const uploadPath = "public/business-logos";
                    fs.mkdirSync(uploadPath, { recursive: true });
                    cb(null, uploadPath);
                },
                filename: (req, file, cb) => {
                    const uniqueSuffix =
                        Date.now() + "-" + Math.round(Math.random() * 1e9);
                    cb(null, uniqueSuffix + extname(file.originalname));
                },
            }),
        }),
    )
    @ApiRecordResponse(Business)
    async createWithLogo(
        @UploadedFile() file: Express.Multer.File,
        @Body() dto: CreateBusinessDto,
    ) {
        if (file) {
            dto.logo_url = `/public/business-logos/${file.filename}`;
        }
        // Không cần thông tin user cho luồng này nên truyền null
        return this.businessService.create(null as any, dto);
    }

    /**
     * Lấy các doanh nghiệp của người dùng hiện tại (dựa trên access token SQL user)
     */
    @Get("my")
    @ApiListResponse(Business)
    async getMyBusinesses(@Req() req: Request) {
        const authHeader = req.headers.authorization || "";
        const token = authHeader.replace(/^Bearer\s+/i, "").trim();
        if (!token) {
            throw new Error("Unauthorized");
        }
        const { secret } = this.configService.get("jwt", { infer: true });
        let payload: any;
        try {
            payload = this.jwtService.verify(token, { secret });
        } catch {
            throw new Error("Unauthorized");
        }
        const ownerId = payload.sub as string;

        const conditions: QueryCondition<Business> = {
            owner_id: ownerId,
        } as any;
        const query: GetManyQuery<Business> = {};

        return this.businessService.getMany(null as any, conditions, query);
    }
}
