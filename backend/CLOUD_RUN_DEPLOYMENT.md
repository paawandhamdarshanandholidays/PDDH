# Cloud Run deployment

Deploy one Spring Boot service from the `backend` directory. It listens on Cloud Run's `PORT` environment variable (9091 locally) and serves all API routes directly; Eureka, the API Gateway, Kafka, and service-to-service URLs are not required.

Build the executable JAR with:

```bash
./mvnw -B clean package
```

The service defaults to the supplied Neon `pddh` database host and `pddh_admin` user. Set `DB_PASSWORD` and `JWT_SECRET` in Cloud Run through Secret Manager, then grant the service access to those secrets. The URL requires TLS. Keep database credentials and signing keys out of source control. Set `CORS_ALLOWED_ORIGINS` to the deployed frontend origin.

Build the container from `backend/` after packaging the JAR. Set the Cloud Run environment variable `CORS_ALLOWED_ORIGINS` to `https://paawan-dham-darshan-and-holidays.vercel.app`. Configure the frontend's runtime `PDDH_API_URL` to `https://paawan-dham-darshan-and-holidays.cloud.run` (no trailing slash); the Angular config uses this URL by default.
