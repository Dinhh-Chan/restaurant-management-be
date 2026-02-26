import { StrObjectId } from "@common/constant";
import { BaseEntity } from "@common/interface/base-entity.interface";
import {
    Column,
    DataType,
    Model,
    Table as SequelizeTable,
    ForeignKey,
    BelongsTo,
} from "sequelize-typescript";
import { Business } from "../../businesses/entities/business.entity";

export enum TableStatus {
    AVAILABLE = "available",
    OCCUPIED = "occupied",
    RESERVED = "reserved",
    CLEANING = "cleaning",
}

@SequelizeTable({
    tableName: "tables",
    timestamps: true,
})
export class Table extends Model<Table> implements BaseEntity {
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

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    table_number: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    table_name: string;

    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    capacity: number;

    @Column({
        type: DataType.ENUM(...Object.values(TableStatus)),
        allowNull: false,
        defaultValue: TableStatus.AVAILABLE,
    })
    status: TableStatus;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    position: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    qr_code_url: string;
}
