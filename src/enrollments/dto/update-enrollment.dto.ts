import { IsEnum } from "class-validator";
import { EnrollmentStatus } from "../entities/enrollment.entity";

export class UpdateEnrollmentDto {
  @IsEnum(EnrollmentStatus)
  status: EnrollmentStatus;
}
