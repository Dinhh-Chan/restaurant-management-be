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

@Table({
    tableName: "food_categories",
    timestamps: true,
})
export class FoodCategory extends Model<FoodCategory> implements BaseEntity {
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
    name: string;

    @Column({
        type: DataType.TEXT,
        allowNull: true,
    })
    description: string;

    @Column({
        type: DataType.INTEGER,
        allowNull: false,
        defaultValue: 0,
    })
    display_order: number;

    @Column({
        type: DataType.BOOLEAN,
        allowNull: false,
        defaultValue: true,
    })
    is_active: boolean;
}
