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
import { User } from "../../users/entities/user.entity";

@Table({
    tableName: "businesses",
    timestamps: true,
})
export class Business extends Model<Business> implements BaseEntity {
    @StrObjectId()
    _id: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    name: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    address: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    phone: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    email: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    logo_url: string;

    @Column({
        type: DataType.TEXT,
        allowNull: true,
    })
    description: string;

    @ForeignKey(() => User)
    @Column({
        type: DataType.STRING,
        allowNull: false,
        field: "owner_id",
    })
    owner_id: string;

    @BelongsTo(() => User)
    owner: User;

    @Column({
        type: DataType.BOOLEAN,
        allowNull: false,
        defaultValue: true,
    })
    is_active: boolean;
}
