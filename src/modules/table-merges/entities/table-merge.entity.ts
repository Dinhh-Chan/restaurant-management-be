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
import { Table } from "../../tables/entities/table.entity";
import { User } from "../../users/entities/user.entity";

export enum TableMergeStatus {
    ACTIVE = "active",
    SPLIT = "split",
}

@SequelizeTable({
    tableName: "table_merges",
    timestamps: true,
})
export class TableMerge extends Model<TableMerge> implements BaseEntity {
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

    @ForeignKey(() => Table)
    @Column({
        type: DataType.STRING,
        allowNull: false,
        field: "main_table_id",
    })
    main_table_id: string;

    @BelongsTo(() => Table, "main_table_id")
    main_table: Table;

    @Column({
        type: DataType.TEXT,
        allowNull: false,
    })
    merged_table_ids: string; // JSON array hoặc text

    @ForeignKey(() => User)
    @Column({
        type: DataType.STRING,
        allowNull: false,
        field: "staff_id",
    })
    staff_id: string;

    @BelongsTo(() => User)
    staff: User;

    @Column({
        type: DataType.DATE,
        allowNull: false,
    })
    merged_at: Date;

    @Column({
        type: DataType.DATE,
        allowNull: true,
    })
    split_at: Date;

    @Column({
        type: DataType.ENUM(...Object.values(TableMergeStatus)),
        allowNull: false,
        defaultValue: TableMergeStatus.ACTIVE,
    })
    status: TableMergeStatus;
}
