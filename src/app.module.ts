import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { EnrollmentsController } from "./enrollments/enrollments.controller";
import { EnrollmentsService } from "./enrollments/enrollments.service";
import { Enrollment } from "./enrollments/entities/enrollment.entity";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: "postgres",
        host: config.get<string>("DB_HOST", "localhost"),
        port: Number(config.get("DB_PORT", 5432)),
        username: config.get<string>("DB_USER", "enrollments_user"),
        password: config.get<string>("DB_PASSWORD", "enrollments_password"),
        database: config.get<string>("DB_NAME", "enrollments_db"),
        entities: [Enrollment],
        synchronize: config.get<string>("DB_SYNCHRONIZE", "true") === "true",
        logging: config.get<string>("DB_LOGGING", "false") === "true",
        retryAttempts: 10,
        retryDelay: 3000,
      }),
    }),
    TypeOrmModule.forFeature([Enrollment]),
  ],
  controllers: [EnrollmentsController],
  providers: [EnrollmentsService],
})
export class AppModule {}
