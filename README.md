# Employee Management System

A Microservices-based Employee Management System built for Enterprise scalability.

## Tech Stack
-   **Backend**: Java 17, Spring Boot 3.2, Spring Cloud Gateway
-   **Security**: JWT, Spring Security, BCrypt
-   **Database**: PostgreSQL
-   **Frontend**: React (Vite), Material UI, Axios

## Prerequisites
-   Java 17+
-   Node.js 18+
-   PostgreSQL 14+
-   Maven (Optional, wrapper included)

## Architecture
The system is divided into three main backend services and one frontend application:

| Service | Port | Description |
| :--- | :--- | :--- |
| **API Gateway** | `8080` | Entry point, routes to Auth and Employee services |
| **Auth Service** | `8081` | User management, Authentication, JWT issuance |
| **Employee Service** | `8082` | Employee profiles, Leave management, Attendance |
| **Frontend** | `5173` | React SPA |

## Setup Instructions

### 1. Database Configuration
Create the required databases in PostgreSQL:
```sql
CREATE DATABASE ems_auth;
CREATE DATABASE ems_employee;
```
*Note: Update the `username` and `password` in `src/main/resources/application.yml` of Auth and Employee services if your Postgres credentials differ from `postgres/password`.*

### 2. Building and Running Backend
It is recommended to run the services in this order:

1.  **Auth Service**:
    ```bash
    cd auth-service
    ./mvnw spring-boot:run
    ```
2.  **Employee Service**:
    ```bash
    cd employee-service
    ./mvnw spring-boot:run
    ```
3.  **API Gateway**:
    ```bash
    cd api-gateway
    ./mvnw spring-boot:run
    ```

### 3. Running Frontend
```bash
cd frontend
npm install
npm run dev
```

### 4. Accessing the App
Open your browser and navigate to `http://localhost:5173`.

## default Login
Register a new user via the "Sign Up" link on the login page.
The first user registered is assigned `ROLE_EMPLOYEE` by default. 
To promote to Admin, you can manually update the database:
```sql
-- Link user_id to role_id 3 (assuming 3 is ADMIN) in user_roles table
```

## API Documentation
Swagger UI is available for backend services:
-   Auth Service: `http://localhost:8081/swagger-ui.html`
-   Employee Service: `http://localhost:8082/swagger-ui.html`
