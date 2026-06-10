# ReqRes Master Data Users - API Automation Suite

This repository contains the end-to-end API Test Automation suite for the **Master Data Users** module of the [ReqRes API](https://reqres.in), built as part of the Technical Assessment.

## Tech Stack
* **Language:** TypeScript
* **Test Runner:** Mocha
* **Assertion Library:** Chai
* **HTTP Client:** Axios
* **Configuration Management:** Dotenv

---

## Directory Structure
```text
api-tests/
├── src/
│   ├── clients/
│   │   └── reqresClient.ts   # Axios API client wrapper
│   ├── config/
│   │   └── env.ts            # Environment configurations loader
│   ├── data/
│   │   └── userData.ts       # Valid/invalid test payloads
│   └── tests/
│       └── users.e2e.spec.ts # Mocha + Chai spec tests
├── .env                      # Environment file containing secrets
├── package.json              # Project dependencies and script runner
├── tsconfig.json             # TypeScript compiler settings
└── README.md                 # Project documentation
```

---

## Setup & Installation

### 1. Prerequisites
Ensure you have **Node.js** (v18 or above recommended) installed on your system.

### 2. Install Dependencies
Navigate to the `api-tests` directory and install the packages:
```bash
cd api-tests
npm install
```

### 3. Configure Environment Variables
Create a file named `.env` in the root of the `api-tests` directory (if not already present) and populate it with the target environment URL and your API key:
```env
BASE_URL=https://reqres.in/api
REQRES_API_KEY=your_valid_reqres_api_key
```

*Note: The test suite accesses `x-api-key` header utilizing `REQRES_API_KEY` to prevent 401 Unauthorized status returned by newer ReqRes API updates.*

---

## Running Tests

To run the complete suite:
```bash
npm run test
```

---

## Test Coverage (Acceptance Criteria)

### A. Positive Scenarios
1. **Create User (POST `/users`):** Verifies user creation with a valid payload, confirming a `201 Created` status code, verification of returned name/job fields, and validation that `id` and `createdAt` keys exist and match their expected data types and formats.
2. **Get Paged Users (GET `/users?page=2`):** Verifies retrieve all users on Page 2, confirming a `200 OK` status code, verifying page schema values (page, per_page, total, total_pages), and checking the data list elements format (correct fields, valid emails containing `@`, and active avatar URLs).
3. **Update User (PUT `/users/2`):** Verifies updating user details, confirming a `200 OK` status, and asserting updated fields and `updatedAt` date validation.
4. **View Single User (GET `/users/2`):** Verifies retrieving detail details for a specific user, validating a `200 OK` status, correct shape properties, and matching identity parameters.
5. **Delete User (DELETE `/users/2`):** Verifies user deletion, confirming a `204 No Content` status and ensuring an empty response payload.

### B. Negative Scenarios
1. **Create User with Empty Payload (POST `/users`):** Verifies that the API handles an empty object gracefully (ReqRes defaults to return `201 Created` with a new `id` but without name/job properties).
2. **Create User with Invalid Empty Fields (POST `/users`):** Verifies behavior when properties are sent with empty string values.
3. **Get Non-Existing Page (GET `/users?page=999`):** Verifies that a non-existing page number returns a `200 OK` status code with an empty `data: []` array.
4. **Update User with Empty Payload (PUT `/users/2`):** Verifies that updating a resource with an empty payload returns a `200 OK` status code with the timestamp update only.
5. **Get Non-Existing User (GET `/users/999`):** Verifies that retrieving a non-existent user returns a `404 Not Found` status code and an empty object.
6. **Delete Non-Existing User (DELETE `/users/999`):** Verifies that deleting a non-existent user is handled gracefully, returning a `204 No Content` status (satisfying DELETE idempotency rules).
