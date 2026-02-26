import { RequestAuthData } from "@common/constant/class/request-auth-data";
import { UserService } from "@module/user/service/user.service";
import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { AccessSsoJwtPayload } from "../auth.interface";
import { SystemRole } from "@module/user/common/constant";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(
        private readonly userService: UserService,
        private readonly configService: ConfigService,
    ) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: configService.get("jwt.secret"),
        });
    }

    validate(payload: AccessSsoJwtPayload & { source?: string; role?: string }): RequestAuthData {
        // Trường hợp token do module SQL users phát hành
        if (payload?.source === "sql-user") {
            const sqlRole = (payload as any).role as string;
            let systemRole: SystemRole;
            switch (sqlRole) {
                case "admin":
                    systemRole = SystemRole.ADMIN;
                    break;
                case "business_owner":
                    systemRole = SystemRole.BUSINESS_OWNER;
                    break;
                case "staff":
                    systemRole = SystemRole.STAFF;
                    break;
                default:
                    systemRole = SystemRole.USER;
            }

            // Không lấy user từ Mongo nữa, trả về user "ảo" đủ thông tin cho guard
            return new RequestAuthData(payload as any, async () => {
                return {
                    _id: payload.sub,
                    email: payload.email,
                    systemRole,
                } as any;
            });
        }

        // Token chuẩn từ module auth (Mongo user)
        return new RequestAuthData(payload, () => {
            return this.userService.internalGetById(payload.sub);
        });
    }
}
