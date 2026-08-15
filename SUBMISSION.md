# Submission Notes

## What I tested

- Wrote unit tests for the task service functions.
- Wrote integration tests for all API endpoints using Supertest.
- Verified pagination functionality.
- Verified status filtering.
- Tested the new task assignment endpoint.
- Tested error handling for invalid requests and missing resources.

## What I'd test next

- Concurrent updates to the same task.
- Performance with a large number of tasks.
- Additional validation edge cases.
- More pagination scenarios and boundary values.

## What surprised me

Writing automated tests quickly exposed bugs in the pagination and status filtering logic that were not obvious during manual testing. This reinforced the value of having a solid automated test suite before releasing software.

## Questions before production

- Should completed tasks keep their original priority?
- Can a task be reassigned multiple times?
- Should page numbers less than 1 return an error?
- Should duplicate task titles be allowed?

## Test Results

- Test Suites: 2 passed
- Tests: 24 passed
- Statement Coverage: 86.75%