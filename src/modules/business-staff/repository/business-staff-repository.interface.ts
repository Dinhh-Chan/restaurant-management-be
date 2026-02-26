import { BaseRepository } from "@module/repository/common/base-repository.interface";
import { BusinessStaff } from "../entities/business-staff.entity";

export interface BusinessStaffRepository
    extends BaseRepository<BusinessStaff> {}
