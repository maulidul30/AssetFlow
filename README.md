<!-- <p align="center"><a href="https://laravel.com" target="_blank"><img src="https://raw.githubusercontent.com/laravel/art/master/logo-lockup/5%20SVG/2%20CMYK/1%20Full%20Color/laravel-logolockup-cmyk-red.svg" width="400" alt="Laravel Logo"></a></p>

<p align="center">
<a href="https://github.com/laravel/framework/actions"><img src="https://github.com/laravel/framework/workflows/tests/badge.svg" alt="Build Status"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/dt/laravel/framework" alt="Total Downloads"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/v/laravel/framework" alt="Latest Stable Version"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/l/laravel/framework" alt="License"></a>
</p> -->

# AssetFlow — Asset Borrowing Management API

AssetFlow is a RESTful API built with Laravel for managing company assets and handling employee borrowing requests. It provides role-based access control, asset management, borrowing workflows, and audit logging.

This project was developed as a backend portfolio project to demonstrate REST API development, authentication, authorization, database relationships, and automated testing.

## Features

- **Authentication:** User registration, login, and logout using Laravel Sanctum.
- **Role-Based Access Control:** Separate permissions for Admin and Staff.
- **Asset Management:** Create, view, update, and delete company assets.
- **Category Management:** Organize assets into categories.
- **Borrowing Management:** Handle borrowing requests, approvals, rejections, and returns.
- **Audit Logging:** Record important borrowing activities.
- **Data Validation:** Validate incoming API requests.
- **Automated Testing:** Feature tests for authentication, authorization, validation, and borrowing workflows.

## User Roles

| Feature | Admin | Staff |
|---|:---:|:---:|
| View assets and categories | Yes | Yes |
| Manage assets | Yes | No |
| Manage categories | Yes | No |
| Submit borrowing requests | Yes | Yes |
| View own borrowing history | Yes | Yes |
| Approve or reject requests | Yes | No |
| Request asset returns | Yes | Yes |
| Confirm asset returns | Yes | No |
| View audit logs | Yes | No |

## Technology Stack

- **Backend:** Laravel 13
- **Language:** PHP 8.4
- **Database:** MySQL
- **Authentication:** Laravel Sanctum
- **Testing:** PHPUnit
- **API Architecture:** RESTful API

## Borrowing Workflow

1. Staff submits an asset borrowing request.
2. The system checks asset availability.
3. Admin approves or rejects the request.
4. If approved, the asset status changes to `borrowed`.
5. Staff submits a return request.
6. Admin confirms the return.
7. The asset status changes back to `available`.

## Database Overview

The application uses the following main tables:

- `users` — Stores user accounts and roles.
- `categories` — Stores asset categories.
- `assets` — Stores company asset information.
- `borrowings` — Stores borrowing transactions and their statuses.
- `audit_logs` — Records important system activities.

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/maulidul30/AssetFlow.git
cd AssetFlow
```

### 2. Install dependencies

```bash
composer install
```

### 3. Configure environment

```bash
cp .env.example .env
```

Update your `.env` file with your database configuration:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=assetflow
DB_USERNAME=root
DB_PASSWORD=
```

### 4. Generate application key

```bash
php artisan key:generate
```

### 5. Run database migrations

Create the `assetflow` database in MySQL, then run:

```bash
php artisan migrate
```

### 6. Start the development server

```bash
php artisan serve
```

The API will be available at:

```text
http://127.0.0.1:8000
```

## API Overview

All API endpoints use the `/api` prefix.

### Authentication

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/register` | Register a new Staff account | Public |
| POST | `/api/login` | Authenticate user | Public |
| POST | `/api/logout` | Logout current user | Authenticated |
| GET | `/api/user` | Get authenticated user | Authenticated |

### Categories

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/categories` | List categories | Authenticated |
| POST | `/api/categories` | Create category | Admin |
| GET | `/api/categories/{id}` | Get category details | Authenticated |
| PUT/PATCH | `/api/categories/{id}` | Update category | Admin |
| DELETE | `/api/categories/{id}` | Delete category | Admin |

### Assets

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/assets` | List assets | Authenticated |
| POST | `/api/assets` | Create asset | Admin |
| GET | `/api/assets/{id}` | Get asset details | Authenticated |
| PUT/PATCH | `/api/assets/{id}` | Update asset | Admin |
| DELETE | `/api/assets/{id}` | Delete asset | Admin |

### Borrowings

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/borrowings` | List borrowing records | Authenticated |
| POST | `/api/borrowings` | Submit borrowing request | Authenticated |
| GET | `/api/borrowings/{id}` | Get borrowing details | Authenticated |
| PATCH | `/api/borrowings/{id}/approve` | Approve borrowing request | Admin |
| PATCH | `/api/borrowings/{id}/reject` | Reject borrowing request | Admin |
| PATCH | `/api/borrowings/{id}/return` | Request asset return | Authenticated |
| PATCH | `/api/borrowings/{id}/confirm-return` | Confirm asset return | Admin |

### Audit Logs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/audit-logs` | View audit logs | Admin |

## Authentication

AssetFlow uses Laravel Sanctum for API authentication.

After successfully logging in, the API returns an authentication token. Include this token in the `Authorization` header when accessing protected endpoints.

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
Accept: application/json
```

## Automated Testing

Run the test suite using:

```bash
php artisan test
```

The test suite covers authentication, authorization, request validation, borrowing operations, and access restrictions.

## Project Status

The backend API and its core automated tests have been implemented. Frontend development and production deployment are planned as the next stages of the project.

## Author

**Ubaidillah Maulidul Ula**

- GitHub: [maulidul30](https://github.com/maulidul30)
- Repository: [AssetFlow](https://github.com/maulidul30/AssetFlow)
