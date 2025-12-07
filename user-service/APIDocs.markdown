**User Service API Documentation**

This document describes the HTTP API exposed by the `user-service` Spring Boot application and includes Postman-ready data to import and test the endpoints locally.

**Overview:**
- **Service:** `user-service`
- **Description:** Basic user signup and login service with users stored in a PostgreSQL database. Passwords are stored using BCrypt. A `JwtUtil` component exists, but current login endpoint returns a `User` object (no JWT token is returned by the current implementation).

**Base URL**
- Local development: `http://localhost:8081`

**Authentication**
- Security components (`JwtAuthFilter`, `SecurityConfig`, `JwtUtil`) are present in the codebase, but the current `UserController` endpoints (`/api/users/signup`, `/api/users/login`) are public and return a `User` JSON. There is a small mismatch between `SecurityConfig`'s permitted path `/api/users/register` and the controller's `/api/users/signup` — test the endpoints below as implemented in code.

**Environment / Prerequisites**
- Java 17+ and Maven installed.
- PostgreSQL running and accessible at the URL specified in `application.yml` (default in the project):

```
url: jdbc:postgresql://localhost:5434/fitnessdb
username: postgres
password: postgres
```

- Application port: `8081` (set in `application.yml`).

**Models**
- `SignupRequest` (request body for signup)
	- `name` (string, required)
	- `email` (string, required, email format)
	- `password` (string, required)

- `LoginRequest` (request body for login)
	- `email` (string, required, email format)
	- `password` (string, required)

- `User` (response model persisted in DB)
	- `id` (long)
	- `name` (string)
	- `email` (string)
	- `password` (string — stored as BCrypt hash)

**Endpoints**

- **GET /**
	- Description: Health / home endpoint.
	- URL: `GET /`
	- Response: 200 OK, content-type `text/plain`
	- Example response body:

```
User Service Running Successfully!
```

- **POST /api/users/signup**
	- Description: Create a new user. Validates email uniqueness. Password is stored hashed.
	- URL: `POST /api/users/signup`
	- Request Headers:
		- `Content-Type: application/json`
	- Request body (JSON):

```json
{
	"name": "Alice Example",
	"email": "alice@example.com",
	"password": "S3cur3P@ssw0rd"
}
```

	- Success response: 200 OK
	- Example response body (JSON):

```json
{
	"id": 1,
	"name": "Alice Example",
	"email": "alice@example.com",
	"password": "$2a$10$e0..." // BCrypt hash
}
```

	- Errors:
		- 400 Bad Request: validation failures (missing/invalid fields).
		- 500 Internal Server Error: if the email already exists (current code throws RuntimeException).

- **POST /api/users/login**
	- Description: Authenticate user by email and password. Current implementation returns the `User` object on success (no JWT token is returned). A password match is checked using BCrypt.
	- URL: `POST /api/users/login`
	- Request Headers:
		- `Content-Type: application/json`
	- Request body (JSON):

```json
{
	"email": "alice@example.com",
	"password": "S3cur3P@ssw0rd"
}
```

	- Success response: 200 OK
	- Example response body (JSON):

```json
{
	"id": 1,
	"name": "Alice Example",
	"email": "alice@example.com",
	"password": "$2a$10$e0..." // BCrypt hash
}
```

	- Errors:
		- 400 Bad Request: validation failures.
		- 500 Internal Server Error: `User not found` or `Invalid password` (current code throws RuntimeException which results in 500). The project includes a `GlobalExceptionHandler` — behavior may vary depending on that handler.

**Testing with cURL**

- Signup example:

```bash
curl -X POST http://localhost:8081/api/users/signup \
	-H "Content-Type: application/json" \
	-d '{"name":"Alice Example","email":"alice@example.com","password":"S3cur3P@ssw0rd"}'
```

- Login example:

```bash
curl -X POST http://localhost:8081/api/users/login \
	-H "Content-Type: application/json" \
	-d '{"email":"alice@example.com","password":"S3cur3P@ssw0rd"}'
```

**Postman**

Below is a Postman Collection (v2.1) you can import directly into Postman. It contains three requests: Home, Signup, Login. Import the collection and an environment with `baseUrl` set to `http://localhost:8081`.

1) To import the collection: create a new file named `user-service-postman-collection.json` (or copy the JSON below) and import it via Postman > Import > File.

2) Create an environment named `user-service-local` with the following variables:

```json
{
	"id": "user-service-local",
	"name": "user-service-local",
	"values": [
		{ "key": "baseUrl", "value": "http://localhost:8081", "enabled": true }
	]
}
```

3) Postman collection (v2.1) — import this JSON as a collection:

```json
{
	"info": {
		"name": "user-service",
		"schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json",
		"version": "1.0.0"
	},
	"item": [
		{
			"name": "Home",
			"request": {
				"method": "GET",
				"header": [],
				"url": {
					"raw": "{{baseUrl}}/",
					"host": ["{{baseUrl}}"],
					"path": [""]
				}
			}
		},
		{
			"name": "Signup",
			"request": {
				"method": "POST",
				"header": [
					{ "key": "Content-Type", "value": "application/json" }
				],
				"body": {
					"mode": "raw",
					"raw": "{\n  \"name\": \"Alice Example\",\n  \"email\": \"alice@example.com\",\n  \"password\": \"S3cur3P@ssw0rd\"\n}"
				},
				"url": {
					"raw": "{{baseUrl}}/api/users/signup",
					"host": ["{{baseUrl}}"],
					"path": ["api","users","signup"]
				}
			}
		},
		{
			"name": "Login",
			"request": {
				"method": "POST",
				"header": [
					{ "key": "Content-Type", "value": "application/json" }
				],
				"body": {
					"mode": "raw",
					"raw": "{\n  \"email\": \"alice@example.com\",\n  \"password\": \"S3cur3P@ssw0rd\"\n}"
				},
				"url": {
					"raw": "{{baseUrl}}/api/users/login",
					"host": ["{{baseUrl}}"],
					"path": ["api","users","login"]
				}
			}
		}
	]
}
```

**Notes & Next steps**
- If you intend to return JWT tokens on login, update `UserService.login` and `UserController.login` to generate and return a token using `JwtUtil.generateToken(email)`. Then protect endpoints by requiring `Authorization: Bearer <token>`.
- The `SecurityConfig` currently permits `/api/users/register` — if you rename or change the endpoint paths, update `SecurityConfig` to match (`/api/users/signup`) or vice versa.

If you'd like, I can also:
- Export the Postman collection as a separate `.json` file in the repo.
- Update the code to return a JWT token on login and adjust the security config accordingly.

