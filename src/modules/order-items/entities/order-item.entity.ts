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
import { Food } from "../../foods/entities/food.entity";

export enum OrderItemStatus {
    ORDERED = "ordered",
    PREPARING = "preparing",
    READY = "ready",
    SERVED = "served",
    CANCELLED = "cancelled",
}

@SequelizeTable({
    tableName: "order_items",
    timestamps: true,
})
export class OrderItem extends Model<OrderItem> implements BaseEntity {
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

    @ForeignKey(() => Food)
    @Column({
        type: DataType.STRING,
        allowNull: false,
        field: "food_id",
    })
    food_id: string;

    @BelongsTo(() => Food)
    food: Food;

    @Column({
        type: DataType.INTEGER,
        allowNull: false,
        defaultValue: 1,
    })
    quantity: number;

    @Column({
        type: DataType.DECIMAL(10, 2),
        allowNull: false,
    })
    unit_price: number;

    @Column({
        type: DataType.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0,
    })
    subtotal: number;

    @Column({
        type: DataType.ENUM(...Object.values(OrderItemStatus)),
        allowNull: false,
        defaultValue: OrderItemStatus.ORDERED,
    })
    status: OrderItemStatus;

    @Column({
        type: DataType.TEXT,
        allowNull: true,
    })
    note: string;
}
