import { OmitType } from "@nestjs/swagger";
import { OrderItem } from "../entities/order-item.entity";

export class CreateOrderItemDto extends OmitType(OrderItem, ["_id"]) {}
