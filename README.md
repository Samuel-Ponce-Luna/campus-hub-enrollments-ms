# Campus Hub Enrollments Microservice

Microservicio TCP de NestJS para gestionar matriculas entre estudiantes y cursos. Simula una relacion entre microservicios sin compartir base de datos: guarda IDs externos y el gateway valida la existencia.

## Responsabilidad

- Crear, listar, consultar, actualizar y eliminar matriculas.
- Evitar matriculas duplicadas por pareja `studentId` + `courseId`.
- Filtrar matriculas por estudiante o curso.
- Mantener su propio Postgres.

## Stack

- NestJS 11
- Transporte TCP
- TypeORM
- PostgreSQL
- Docker multi-stage

## Variables de entorno

| Variable | Valor por defecto | Uso |
| --- | --- | --- |
| `ENROLLMENTS_HOST` | `0.0.0.0` | Host TCP |
| `ENROLLMENTS_PORT` | `3013` | Puerto TCP |
| `DB_HOST` | `localhost` | Host de Postgres |
| `DB_PORT` | `5432` | Puerto de Postgres |
| `DB_USER` | `enrollments_user` | Usuario de base de datos |
| `DB_PASSWORD` | `enrollments_password` | Password de base de datos |
| `DB_NAME` | `enrollments_db` | Nombre de base de datos |
| `DB_SYNCHRONIZE` | `true` | Sincroniza esquema para desarrollo |

## Ejecucion local

```bash
npm install
npm run start:dev
```

En arquitectura completa se arranca desde `campus-hub-infra` con Docker Compose.

## Contratos TCP

| Comando | Payload | Descripcion |
| --- | --- | --- |
| `enrollments.findAll` | `{ "studentId": "uuid?", "courseId": "uuid?" }` | Lista o filtra matriculas |
| `enrollments.create` | `CreateEnrollmentDto` | Crea matricula |
| `enrollments.findOne` | `{ "id": "uuid" }` | Obtiene matricula |
| `enrollments.update` | `{ "id": "uuid", "dto": { "status": "active" } }` | Cambia estado |
| `enrollments.remove` | `{ "id": "uuid" }` | Elimina matricula |

## Calidad

```bash
npm run typecheck
npm run build
```

## Autor

Practica desarrollada para U.T.5 - Actividad 2, arquitectura de gateway con microservicios NestJS.
