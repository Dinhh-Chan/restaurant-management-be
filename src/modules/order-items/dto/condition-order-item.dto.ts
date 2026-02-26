import { PartialType } from "@nestjs/swagger";
import { OrderItem } from "../entities/order-item.entity";

export class ConditionOrderItemDto extends PartialType(OrderItem) {}
