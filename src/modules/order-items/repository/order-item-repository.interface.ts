import { BaseRepository } from "@module/repository/common/base-repository.interface";
import { OrderItem } from "../entities/order-item.entity";

export interface OrderItemRepository extends BaseRepository<OrderItem> {}
