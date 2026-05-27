import { HttpStatus } from "@nestjs/common";
import { RpcException } from "@nestjs/microservices";

export function rpcError(
  statusCode: HttpStatus,
  message: string | string[],
  error = "Microservice Error",
) {
  return new RpcException({
    statusCode,
    message,
    error,
  });
}

export function isUniqueViolation(error: unknown): boolean {
  const driverError = (error as { driverError?: { code?: string } })
    ?.driverError;
  return driverError?.code === "23505";
}
