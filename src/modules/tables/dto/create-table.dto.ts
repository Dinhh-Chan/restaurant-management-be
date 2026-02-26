import { OmitType } from "@nestjs/swagger";
import { Table } from "../entities/table.entity";

export class CreateTableDto extends OmitType(Table, ["_id"]) {}
