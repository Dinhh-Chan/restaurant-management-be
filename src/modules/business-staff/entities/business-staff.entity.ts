import { StrObjectId } from "@common/constant";
import { BaseEntity } from "@common/interface/base-entity.interface";
import {
    Column,
    DataType,
    Model,
    Table,
    ForeignKey,
    BelongsTo,
} from "sequelize-typescript";
import { Business } from "../../businesses/entities/business.entity";
import { User } from "../../users/entities/user.entity";

export enum BusinessStaffStatus {
    ACTIVE = "active",
    INACTIVE = "inactive",
    PENDING = "pending",
}

@Table({
    tableName: "business_staff",
    timestamps: true,
})
export class BusinessStaff extends Model<BusinessStaff> implements BaseEntity {
    @StrObjectId()
    _id: string;

    @ForeignKey(() => Business)
    @Column({
        type: DataType.STRING,
        allowNull: false,
        field: "business_id",
    })
    business_id: string;

    @BelongsTo(() => Business)
    business: Business;

    @ForeignKey(() => User)
    @Column({
        type: DataType.STRING,
        allowNull: false,
        field: "user_id",
    })
    user_id: string;

    @BelongsTo(() => User)
    user: User;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    position: string;

    @Column({
        type: DataType.DECIMAL(10, 2),
        allowNull: true,
    })
    salary: number;

    @Column({
        type: DataType.DATE,
        allowNull: true,
    })
    start_date: Date;

    @Column({
        type: DataType.ENUM(...Object.values(BusinessStaffStatus)),
        allowNull: false,
        defaultValue: BusinessStaffStatus.PENDING,
    })
    status: BusinessStaffStatus;
}
