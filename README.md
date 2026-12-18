# Task Manager API

A RESTful Task Manager API built with Node.js and Express.js. It provides endpoints for managing tasks, filtering tasks by status, pagination, and task assignment.

## Features

- Create and manage tasks.
- Retrieve tasks through API endpoints.
- Filter tasks by status.
- Support pagination for task results.
- Assign tasks using a dedicated endpoint.
- Handle invalid requests and missing resources.
- Validate API functionality through automated tests.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Language:** JavaScript
- **Testing:** Jest
- **API Testing:** Supertest
- **Dependency:** UUID

## Getting Started

### Prerequisites

Make sure you have Node.js and npm installed.

### Installation

1. Clone the repository:

   ```bash
   git clone <https://github.com/TanishaAdari/Take-Home-Assignment-The-Untested-API>
   ```

2. Navigate to the project directory:

   ```bash
   cd Take-Home-Assignment-The-Untested-API
   ```

3. Install the dependencies:

   ```bash
   npm install
   ```

### Run the Application

```bash
npm start
```

The application starts using `src/app.js`.

## Testing

Run the automated tests:

```bash
npm test
```

Generate the test coverage report:

```bash
npm run coverage
```

## Test Results

- **Test Suites:** 2 passed
- **Tests:** 24 passed
- **Statement Coverage:** 86.75%

## Bug Fixes

During testing, two issues were identified and fixed.

### 1. Incorrect Pagination Offset

**Issue:** The original pagination calculation used `page * limit`, causing the first page to return incorrect tasks.

**Fix:**

```javascript
const offset = (page - 1) * limit;
```

This ensures pagination starts from the correct position.

### 2. Incorrect Status Filtering

**Issue:** The original filtering logic used `includes()`, which could return tasks with partially matching status values.

**Fix:**

```javascript
const getByStatus = (status) =>
  tasks.filter((t) => t.status === status);
```

This ensures that only tasks with an exact matching status are returned.

Both issues were verified with automated tests, and all 24 tests passed.

---

## Project Status

The identified bugs have been fixed, and the current automated test suite passes successfully.
