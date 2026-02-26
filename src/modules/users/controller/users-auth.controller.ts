import { ApiRecordResponse } from "@common/decorator/api.decorator";
import { ApiError } from "@config/exception/api-error";
import {
    Body,
    Controller,
    Post,
    Req,
    UploadedFile,
    UseInterceptors,
} from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { FileInterceptor } from "@nestjs/platform-express";
import { Request } from "express";
import { diskStorage } from "multer";
import { extname } from "path";
import * as fs from "fs";
import { LoginDto } from "../dto/login.dto";
import { RegisterDto } from "../dto/register.dto";
import { UserService } from "../services/user.service";

@Controller("users")
@ApiTags("Users Auth")
export class UsersAuthController {
    constructor(private readonly usersService: UserService) {}

    @Post("auth/login")
    @ApiRecordResponse(Object)
    async login(@Req() req: Request, @Body() dto: LoginDto) {
        const loginResult = await this.usersService.login(dto);
        if (!loginResult) {
            throw ApiError.Unauthorized("error-unauthorized");
        }
        const userAgent = req.headers["user-agent"] || "";
        const ua = String(userAgent).toLowerCase();
        // Heuristic: nếu là mobile app/native/okhttp/... thì coi là "app", ngược lại "web"
        const isApp =
            ua.includes("android") ||
            ua.includes("iphone") ||
            ua.includes("ipad") ||
            ua.includes("okhttp") ||
            ua.includes("mobile") ||
            ua.includes("flutter") ||
            ua.includes("reactnative") ||
            ua.includes("react-native");

        const platform = isApp ? "app" : "web";

        return {
            ...loginResult,
            platform,
        };
    }

    @Post("auth/logout")
    @ApiRecordResponse(Object)
    async logout() {
        // Với cơ chế token không hết hạn và không lưu trạng thái trên server,
        // logout chỉ là yêu cầu để FE xoá token phía client.
        return {
            success: true,
        };
    }

    @Post("register")
    @ApiRecordResponse(Object)
    @UseInterceptors(
        FileInterceptor("avatar", {
            storage: diskStorage({
                destination: (req, file, cb) => {
                    const uploadPath = "public/avatars";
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
    async register(
        @UploadedFile() file: Express.Multer.File,
        @Body() dto: RegisterDto,
    ) {
        if (file) {
            // Đường dẫn tương đối để FE truy cập (tùy cấu hình static, có thể cần chỉnh lại)
            dto.avatar_url = `/public/avatars/${file.filename}`;
        }
        return this.usersService.register(dto);
    }
}

