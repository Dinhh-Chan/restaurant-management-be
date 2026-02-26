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
import { Order } from "../../orders/entities/order.entity";
import { Table } from "../../tables/entities/table.entity";
import { User } from "../../users/entities/user.entity";

@SequelizeTable({
    tableName: "table_transfers",
    timestamps: true,
})
export class TableTransfer extends Model<TableTransfer> implements BaseEntity {
    @StrObjectId()
    _id: string;

    @ForeignKey(() => Order)
    @Column({
        type: DataType.STRING,
        allowNull: false,
        field: "order_id",
    })
    order_id: string;

    @BelongsTo(() => Order)
    order: Order;

    @ForeignKey(() => Table)
    @Column({
        type: DataType.STRING,
        allowNull: false,
        field: "from_table_id",
    })
    from_table_id: string;

    @BelongsTo(() => Table, "from_table_id")
    from_table: Table;

    @ForeignKey(() => Table)
    @Column({
        type: DataType.STRING,
        allowNull: false,
        field: "to_table_id",
    })
    to_table_id: string;

    @BelongsTo(() => Table, "to_table_id")
    to_table: Table;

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
        type: DataType.TEXT,
        allowNull: true,
    })
    reason: string;

    @Column({
        type: DataType.DATE,
        allowNull: false,
    })
    transferred_at: Date;
}
