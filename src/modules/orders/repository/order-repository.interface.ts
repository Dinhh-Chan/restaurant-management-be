import { BaseRepository } from "@module/repository/common/base-repository.interface";
import { Order } from "../entities/order.entity";

export interface OrderRepository extends BaseRepository<Order> {}
