import { IsEnum, IsOptional, IsUUID } from "class-validator";
import { EnrollmentStatus } from "../entities/enrollment.entity";

export class CreateEnrollmentDto {
  @IsUUID()
  studentId: string;

  @IsUUID()
  courseId: string;

  @IsOptional()
  @IsEnum(EnrollmentStatus)
  status?: EnrollmentStatus;
}
