import { StrObjectId } from "@common/constant";
import { BaseEntity } from "@common/interface/base-entity.interface";
import {
    Column,
    DataType,
    Model,
    Table,
} from "sequelize-typescript";

export enum UserRole {
    ADMIN = "admin",
    BUSINESS_OWNER = "business_owner",
    STAFF = "staff",
}

@Table({
    tableName: "users",
    timestamps: true,
})
export class User extends Model<User> implements BaseEntity {
    @StrObjectId()
    _id: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
        unique: true,
    })
    email: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    password_hash: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    full_name: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    phone: string;

    @Column({
        type: DataType.ENUM(...Object.values(UserRole)),
        allowNull: false,
        defaultValue: UserRole.STAFF,
    })
    role: UserRole;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    avatar_url: string;

    @Column({
        type: DataType.BOOLEAN,
        allowNull: false,
        defaultValue: true,
    })
    is_active: boolean;
}
