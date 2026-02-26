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
import { FoodCategory } from "../../food-categories/entities/food-category.entity";
import { Business } from "../../businesses/entities/business.entity";

@Table({
    tableName: "foods",
    timestamps: true,
})
export class Food extends Model<Food> implements BaseEntity {
    @StrObjectId()
    _id: string;

    @ForeignKey(() => FoodCategory)
    @Column({
        type: DataType.STRING,
        allowNull: false,
        field: "category_id",
    })
    category_id: string;

    @BelongsTo(() => FoodCategory)
    category: FoodCategory;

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
    name: string;

    @Column({
        type: DataType.TEXT,
        allowNull: true,
    })
    description: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    image_url: string;

    @Column({
        type: DataType.DECIMAL(10, 2),
        allowNull: false,
    })
    price: number;

    @Column({
        type: DataType.DECIMAL(10, 2),
        allowNull: true,
    })
    cost_price: number;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    unit: string;

    @Column({
        type: DataType.BOOLEAN,
        allowNull: false,
        defaultValue: true,
    })
    is_available: boolean;
}
