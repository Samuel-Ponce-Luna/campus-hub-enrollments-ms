import { HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { FindOptionsWhere, Repository } from "typeorm";
import { isUniqueViolation, rpcError } from "../common/rpc-error";
import { CreateEnrollmentDto } from "./dto/create-enrollment.dto";
import { UpdateEnrollmentDto } from "./dto/update-enrollment.dto";
import { Enrollment } from "./entities/enrollment.entity";

@Injectable()
export class EnrollmentsService {
  constructor(
    @InjectRepository(Enrollment)
    private readonly enrollmentsRepository: Repository<Enrollment>,
  ) {}

  findAll(filters: { studentId?: string; courseId?: string } = {}) {
    const where: FindOptionsWhere<Enrollment> = {};

    if (filters.studentId) {
      where.studentId = filters.studentId;
    }

    if (filters.courseId) {
      where.courseId = filters.courseId;
    }

    return this.enrollmentsRepository.find({
      where,
      order: {
        enrolledAt: "DESC",
      },
    });
  }

  async create(dto: CreateEnrollmentDto) {
    try {
      const enrollment = this.enrollmentsRepository.create(dto);
      return await this.enrollmentsRepository.save(enrollment);
    } catch (error) {
      if (isUniqueViolation(error)) {
        throw rpcError(
          HttpStatus.CONFLICT,
          "The student is already enrolled in this course",
          "Conflict",
        );
      }

      throw error;
    }
  }

  async findOne(id: string) {
    const enrollment = await this.enrollmentsRepository.findOneBy({ id });

    if (!enrollment) {
      throw rpcError(HttpStatus.NOT_FOUND, "Enrollment not found", "Not Found");
    }

    return enrollment;
  }

  async update(id: string, dto: UpdateEnrollmentDto) {
    const enrollment = await this.findOne(id);
    enrollment.status = dto.status;

    return this.enrollmentsRepository.save(enrollment);
  }

  async remove(id: string) {
    const enrollment = await this.findOne(id);
    await this.enrollmentsRepository.remove(enrollment);

    return {
      id,
      deleted: true,
    };
  }
}
