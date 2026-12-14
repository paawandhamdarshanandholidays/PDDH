# PDDH Backend

The backend is one Spring Boot application, built as one executable JAR and served on port `9091`. Controllers, business services, repositories, and persistence entities from the former services are compiled directly in this project. Business workflows use in-process Spring service calls; Kafka, Eureka, and the API Gateway are not part of the application.

## Local development

Requirements: JDK 25, PostgreSQL, and PowerShell.

The application uses the existing PostgreSQL database `pddh`. Existing per-microservice databases are left untouched. From this directory run:

```powershell
.\mvnw.cmd package
.\run-backend.ps1
```

## Import into Eclipse

Use an Eclipse workspace folder separate from this project directory. Choose **File > Import > Maven > Existing Maven Projects**, set the root directory to the repository's `backend` folder, and select `backend/pom.xml`. Configure a JDK 25 under **Preferences > Java > Installed JREs**, then run **Maven > Update Project** after import.

The Eclipse project name is `pddh-backend` to avoid collisions with a generic `backend` project. Its project metadata declares both Java and Maven natures; the POM remains the source of dependency and compiler settings.

By default the application targets the supplied Neon `pddh` database as `pddh_admin` and listens on `http://localhost:9091`. Set `DB_PASSWORD` through your local environment or deployment secret store; never commit the password. Override the database values with environment variables as needed:

| Variable | Default | Purpose |
| --- | --- | --- |
| `SERVER_PORT` | `9091` | HTTP port |
| `DB_URL` | Supplied Neon `pddh` connection (TLS required) | PostgreSQL JDBC URL |
| `DB_USERNAME` | `pddh_admin` | PostgreSQL username |
| `DB_PASSWORD` | (required) | PostgreSQL password; set as a secret |
| `JWT_SECRET` | Local-development-only value | JWT signing secret; set a unique secret outside local development |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:4200` | Comma-separated frontend origins |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USERNAME`, `SMTP_PASSWORD`, `SMTP_FROM` | Empty/default SMTP settings | Password-reset email delivery |

Hibernate updates tables at startup. Existing per-service databases are not migrated, modified, or deleted by the monolith.
The local PowerShell launcher stores rolling logs outside the repository in its parent directory under `pddh-backend_logs/` (for this checkout: `C:\code\pddh-backend_logs\`). Set `PAWANDHAM_LOG_ROOT` to select another external log root; paths inside the repository are redirected outside it. API request method, path, status, duration, and request ID are logged. Hibernate SQL and `JdbcTemplate` statements are logged without bind values; Cloud Run also captures console logs in Cloud Logging.

## API

The existing frontend origin and API paths are retained. The Angular app defaults to `http://localhost:9091`; set `globalThis.PDDH_API_URL` to override it.

- Authentication and account management: `/auth` and `/api/users`
- Public catalog reads: `/api/catalog/{temples,places,events,offers,gallery,contact,trips,hotels}`
- Booking management: `/api/bookings` and paged `/api/bookings/page`
- Role dashboards and profiles: `/api/roles/{ceo,admin,manager,staff,customer}`
- Enquiries: `/api/enquiries` and paged `/api/enquiries/page`
- User directory: `/api/users/directory` and paged `/api/users/directory/page`
- Health: `/actuator/health`

Public catalog reads, login, registration, and enquiry submissions remain public. Other protected operations require a JWT bearer token.
Paged booking, enquiry, and directory requests accept `page`, `size`, `sort`, and `direction`; each request is capped at 50 rows. Customer booking pages are scoped to the authenticated customer. The Angular frontend uses these paged endpoints for management tables, the user directory, and the customer’s own bookings.

## Container

Build the JAR first, then build the image from this directory:

```powershell
.\mvnw.cmd package
docker build -t pddh-backend -f Dockerfile .
```

Configure `DB_URL`, database credentials, and a production `JWT_SECRET` for the container, then publish only port `9091`.
