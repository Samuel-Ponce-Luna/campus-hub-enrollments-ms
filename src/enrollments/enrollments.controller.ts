import { Controller } from "@nestjs/common";
import { MessagePattern, Payload } from "@nestjs/microservices";
import { CreateEnrollmentDto } from "./dto/create-enrollment.dto";
import { UpdateEnrollmentDto } from "./dto/update-enrollment.dto";
import { EnrollmentsService } from "./enrollments.service";

@Controller()
export class EnrollmentsController {
  constructor(private readonly enrollmentsService: EnrollmentsService) {}

  @MessagePattern({ cmd: "enrollments.findAll" })
  findAll(@Payload() filters: { studentId?: string; courseId?: string }) {
    return this.enrollmentsService.findAll(filters);
  }

  @MessagePattern({ cmd: "enrollments.create" })
  create(@Payload() dto: CreateEnrollmentDto) {
    return this.enrollmentsService.create(dto);
  }

  @MessagePattern({ cmd: "enrollments.findOne" })
  findOne(@Payload("id") id: string) {
    return this.enrollmentsService.findOne(id);
  }

  @MessagePattern({ cmd: "enrollments.update" })
  update(@Payload() payload: { id: string; dto: UpdateEnrollmentDto }) {
    return this.enrollmentsService.update(payload.id, payload.dto);
  }

  @MessagePattern({ cmd: "enrollments.remove" })
  remove(@Payload("id") id: string) {
    return this.enrollmentsService.remove(id);
  }
}
