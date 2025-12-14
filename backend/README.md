# FitPlanHub Backend

Spring Boot backend for the FitPlanHub platform.

## Features

- User & Trainer Authentication (JWT)
- Trainer Dashboard - Create, Edit, Delete Fitness Plans
- User Subscriptions
- Access Control (Preview vs Full Access)
- Follow/Unfollow Trainers
- Personalized Feed

## Tech Stack

- Spring Boot 3.2.0
- Spring Security with JWT
- Spring Data JPA
- H2 Database (Development)
- PostgreSQL (Production Ready)
- Lombok

## Getting Started

### Prerequisites

- Java 17 or higher
- Maven 3.6 or higher

### Running the Application

1. Navigate to the backend directory:
\`\`\`bash
cd backend
\`\`\`

2. Run the application:
\`\`\`bash
./mvnw spring-boot:run
\`\`\`

The API will be available at `http://localhost:8080`

### H2 Console

Access the H2 database console at: `http://localhost:8080/h2-console`

- JDBC URL: `jdbc:h2:mem:fitplanhubdb`
- Username: `sa`
- Password: (leave empty)

## API Endpoints

### Authentication

- `POST /api/auth/signup` - Register new user/trainer
- `POST /api/auth/login` - Login

### Fitness Plans

- `GET /api/plans/all` - Get all plans (public)
- `GET /api/plans/{id}` - Get plan details
- `GET /api/plans/feed` - Get personalized feed
- `GET /api/plans/subscribed` - Get subscribed plans
- `GET /api/plans/trainer/{trainerId}` - Get trainer's plans
- `POST /api/plans` - Create plan (Trainer only)
- `PUT /api/plans/{id}` - Update plan (Trainer only)
- `DELETE /api/plans/{id}` - Delete plan (Trainer only)
- `POST /api/plans/{id}/subscribe` - Subscribe to plan
- `DELETE /api/plans/{id}/subscribe` - Unsubscribe from plan

### Users & Trainers

- `GET /api/users/trainers` - Get all trainers
- `GET /api/users/trainers/{id}` - Get trainer details
- `GET /api/users/following` - Get followed trainers
- `POST /api/users/trainers/{id}/follow` - Follow trainer
- `DELETE /api/users/trainers/{id}/follow` - Unfollow trainer

## Configuration

Edit `src/main/resources/application.properties` to configure:

- Database connection
- JWT secret and expiration
- CORS allowed origins

## Production Deployment

To use PostgreSQL in production:

1. Update `application.properties`:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/fitplanhub
spring.datasource.username=your_username
spring.datasource.password=your_password
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQLDialect
spring.jpa.hibernate.ddl-auto=update
