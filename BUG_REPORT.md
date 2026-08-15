# Bug Report

## Overview

During testing, two bugs were identified in the task service implementation. Both issues were reproduced with automated tests, fixed, and verified.

---

## Bug 1: Incorrect Pagination Offset

### Description

The pagination logic calculated the offset incorrectly.

Original implementation:

```javascript
const offset = page * limit;
```

For example, when requesting:

- Page = 1
- Limit = 2

the API returned Task 3 and Task 4 instead of Task 1 and Task 2.

### Impact

The first page of results skipped the first set of tasks, causing incorrect pagination.

### Fix

Updated the offset calculation to:

```javascript
const offset = (page - 1) * limit;
```

### Verification

A Jest unit test was added to verify that requesting the first page correctly returns the first set of tasks.

---

## Bug 2: Incorrect Status Filtering

### Description

The status filter used partial string matching.

Original implementation:

```javascript
const getByStatus = (status) => tasks.filter((t) => t.status.includes(status));
```

This caused unintended matches.

Example:

```
GET /tasks?status=in
```

returned tasks with status:

```
in_progress
```

even though there is no valid status named `in`.

### Impact

The API returned incorrect results for partial status values.

### Fix

Replaced partial matching with exact matching.

Updated implementation:

```javascript
const getByStatus = (status) => tasks.filter((t) => t.status === status);
```

### Verification

A unit test was added to ensure only exact status values are returned.

---

## Summary

Both bugs were identified through automated testing, fixed, and verified successfully. All tests now pass.

- Test Suites: 2 passed
- Tests: 24 passed
- Statement Coverage: 86.75%