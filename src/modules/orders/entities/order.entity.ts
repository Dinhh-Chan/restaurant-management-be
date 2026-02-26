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

export enum PaymentMethod {
    CASH = "cash",
    CARD = "card",
    TRANSFER = "transfer",
    E_WALLET = "e-wallet",
}

export enum OrderStatus {
    PENDING = "pending",
    CONFIRMED = "confirmed",
    PREPARING = "preparing",
    SERVED = "served",
    COMPLETED = "completed",
    CANCELLED = "cancelled",
}

@SequelizeTable({
    tableName: "orders",
    timestamps: true,
})
export class Order extends Model<Order> implements BaseEntity {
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
        field: "table_id",
    })
    table_id: string;

    @BelongsTo(() => Table)
    table: Table;

    @Column({
        type: DataType.STRING,
        allowNull: false,
        unique: true,
    })
    order_number: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    customer_name: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    customer_phone: string;

    @ForeignKey(() => User)
    @Column({
        type: DataType.STRING,
        allowNull: true,
        field: "staff_id",
    })
    staff_id: string;

    @BelongsTo(() => User)
    staff: User;

    @Column({
        type: DataType.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0,
    })
    subtotal: number;

    @Column({
        type: DataType.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0,
    })
    discount: number;

    @Column({
        type: DataType.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0,
    })
    tax: number;

    @Column({
        type: DataType.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0,
    })
    total_amount: number;

    @Column({
        type: DataType.ENUM(...Object.values(PaymentMethod)),
        allowNull: true,
    })
    payment_method: PaymentMethod;

    @Column({
        type: DataType.ENUM(...Object.values(OrderStatus)),
        allowNull: false,
        defaultValue: OrderStatus.PENDING,
    })
    status: OrderStatus;

    @Column({
        type: DataType.TEXT,
        allowNull: true,
    })
    note: string;

    @Column({
        type: DataType.DATE,
        allowNull: true,
    })
    completed_at: Date;
}
