# Stage 1: Build the JAR using Maven + Java 25
FROM maven:3.9-eclipse-temurin-25 AS build
WORKDIR /app

COPY pom.xml .
RUN mvn dependency:go-offline -B

COPY src ./src
RUN mvn clean package -DskipTests

# Stage 2: Lightweight Runtime
FROM eclipse-temurin:25-jre
WORKDIR /app

# Create log directory owned by non-root user 10001 (prevents startup failure if file appender is active)
RUN mkdir -p /var/log/pawandhamdarshanandholidays_log \
    && chown -R 10001:10001 /var/log/pawandhamdarshanandholidays_log

COPY --from=build --chown=10001:10001 /app/target/*.jar app.jar

ENV PAWANDHAM_LOG_ROOT=/var/log/pawandhamdarshanandholidays_log
# Container-aware JVM flags: automatically adapts heap to Cloud Run memory (--memory 1Gi)
ENV JAVA_TOOL_OPTIONS="-XX:+UseContainerSupport -XX:MaxRAMPercentage=70.0 -XX:MaxMetaspaceSize=256m -XX:+ExitOnOutOfMemoryError"

USER 10001
EXPOSE 9091

ENTRYPOINT ["java", "-jar", "app.jar"]