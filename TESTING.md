
# Feedback Intake Service – Testing Documentation

## 1. Overview

This document describes the testing strategy,
test execution and code coverage for the
Feedback Intake Service.

### Technology Stack

Frontend:
- React
- TypeScript
- Vitest / React Testing Library (if configured)

Backend:
- NestJS
- Jest
- Supertest

## 2. Backend Testing

### Testing Framework
- Jest
- NestJS Testing Module
- Supertest for API integration tests

### Test Categories

#### Unit Testing
- AppController
- AppService
- FeedbackController
- FeedbackService

#### API Testing
- Create feedback
- Get all feedback
- Update feedback
- Invalid request handling
- HTTP status code validation

### Backend Coverage
 % Coverage report from v8
-------------------------|---------|----------|---------|---------|-------------------
File                     | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
-------------------------|---------|----------|---------|---------|-------------------
All files                |     100 |     90.9 |     100 |     100 |
 src                     |     100 |       50 |     100 |     100 |
  app.controller.ts      |     100 |       50 |     100 |     100 | 4
  app.service.ts         |     100 |      100 |     100 |     100 |
 src/ai                  |     100 |    96.42 |     100 |     100 |
  ai.schema.ts           |     100 |      100 |     100 |     100 |
  ai.service.ts          |     100 |    96.42 |     100 |     100 | 16
 src/dto                 |     100 |      100 |     100 |     100 |
  create-feedback.dto.ts |       0 |        0 |       0 |       0 |
  update-feedback.dto.ts |     100 |      100 |     100 |     100 |
 src/feedback            |     100 |    85.71 |     100 |     100 |
  feedback.controller.ts |     100 |       50 |     100 |     100 | 22
  feedback.repository.ts |     100 |      100 |     100 |     100 |
  feedback.schema.ts     |     100 |      100 |     100 |     100 |
  feedback.service.ts    |     100 |       90 |     100 |     100 | 24
-------------------------|---------|----------|---------|---------|-------------------

Note: These are the previously observed
coverage results. Update after each test run.

### Coverage Gaps

- Increase service-level test coverage.
- Cover controller error scenarios.
- Test validation failures.
- Test all conditional branches.
- Test edge cases and invalid inputs.

## 3. Frontend Testing

### Testing Framework
- Vitest
- React Testing Library

### Test Categories

- Feedback form rendering
- Form validation
- Feedback submission
- Feedback listing
- Feedback update
- API error handling
- Loading states
- Component interaction

### Frontend Coverage

| Metric | Coverage |
|---|---:|
| Statements | Not measured |
| Branches | Not measured |
| Functions | Not measured |
| Lines | Not measured |

## 4. Integration Testing

Verify communication between frontend and backend.

Test scenarios:

- Submit feedback from UI.
- Retrieve feedback from API.
- Update feedback.
- Handle backend errors.
- Verify frontend API configuration.

## 5. Deployment Testing

Verify deployed application functionality.

- Frontend loads through CloudFront.
- Backend API responds through Elastic Beanstalk.
- Frontend connects to deployed backend.
- API requests return expected responses.
- Invalid requests return appropriate errors.

## 6. Test Execution Commands

### Backend

npm test

npm run test:cov

### Frontend

npm run test

npm run test:coverage

## 7. Future Improvements

- Increase backend coverage above 80%.
- Increase frontend coverage above 80%.
- Add API integration tests.
- Add end-to-end testing using Playwright.
- Add automated tests to GitHub Actions.
- Generate coverage reports during CI/CD.

## 8. Testing Standards

- Test all critical business logic.
- Cover positive and negative scenarios.
- Test validation and exception handling.
- Avoid testing only happy paths.
- Maintain coverage reports.
- Execute tests before deployment.
