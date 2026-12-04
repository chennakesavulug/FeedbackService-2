# Feedback Intake Service — Project Plan

## 1. Project Overview

The Feedback Intake Service is a full-stack application that allows users to submit feedback and manage submitted feedback records.

### Technology stack

| Area | Technology |
|---|---|
| Frontend | React, TypeScript, Vite |
| Backend | NestJS, Node.js, TypeScript |
| API | REST |
| Frontend hosting | Amazon S3 |
| CDN and HTTPS entry point | Amazon CloudFront |
| Backend hosting | AWS Elastic Beanstalk |
| Infrastructure as Code | Terraform |
| Current backend storage | In-memory `Map` (not persistent) |

## 2. Objectives

- Provide a simple interface to submit feedback.
- Display feedback records returned by the backend API.
- Allow users to update feedback status and delete records.
- Validate incoming feedback and return meaningful API errors.
- Deploy the frontend and backend to AWS.
- Keep deployment steps repeatable and support backend rollback.

## 3. Scope

### In scope

- Feedback submission through the React UI.
- Displaying/reloading the feedback list.
- Updating a feedback record's status.
- Deleting a feedback record.
- Backend request validation and error handling.
- Frontend-to-backend communication through the CloudFront distribution.
- AWS deployment and basic post-deployment verification.
- Infrastructure configuration managed with Terraform.

### Out of scope / known limitations

- Durable feedback storage: the current backend uses an in-memory `Map`; data can be lost when the process restarts or the environment is replaced.
- User authentication and role-based access control, unless separately implemented.
- Production-grade database backup and recovery.
- Advanced reporting, analytics, and search unless separately implemented.

## 4. Functional Requirements

1. A user can open the feedback form from the Add Feedback control.
2. A user can submit valid feedback.
3. The application displays the feedback records returned by the API.
4. A user can reload the list to retrieve the latest records.
5. A user can update the status of an existing feedback record.
6. A user can delete an existing feedback record.
7. The API validates input and returns appropriate HTTP status codes for invalid or missing records.
8. The UI displays a success or error message based on the result of an operation and does not show stale success feedback for a later operation.

## 5. Acceptance Criteria — Gherkin

The scenarios below define observable expected behavior. They can be used as the basis for manual tests and automated acceptance/API tests.

### Feature: Submit feedback

```gherkin
Feature: Submit feedback

  Scenario: User submits valid feedback
    Given the feedback application is available
    And the feedback form is open
    When the user enters valid feedback
    And the user submits the form
    Then the feedback API should accept the request
    And the new feedback record should be created
    And the feedback list should show the newly created record
    And the user should see a success confirmation

  Scenario: User submits empty feedback
    Given the feedback form is open
    When the user submits the form without entering feedback
    Then the feedback should not be created
    And the user should see a validation message

  Scenario: Feedback submission fails
    Given the feedback form is open
    And the feedback API is unavailable
    When the user submits valid feedback
    Then the application should show an error message
    And the application should remain usable
```

### Feature: View and reload feedback

```gherkin
Feature: View feedback

  Scenario: User views existing feedback
    Given feedback records exist
    When the user opens the feedback page
    Then the application should request the feedback list
    And the returned feedback records should be displayed

  Scenario: User reloads the feedback list
    Given the feedback page is open
    And feedback records have changed on the server
    When the user reloads the feedback list
    Then the application should request the latest feedback records
    And the displayed list should reflect the API response

  Scenario: No feedback records exist
    Given no feedback records exist
    When the user opens or reloads the feedback page
    Then the application should display an empty state
    And the application should not display a false error
```

### Feature: Update feedback

```gherkin
Feature: Update feedback

  Scenario: User updates an existing feedback status
    Given a feedback record exists
    When the user selects a valid new status
    And the status update is submitted
    Then the API should update the feedback record
    And the updated status should be displayed in the feedback list

  Scenario: User updates a feedback record that does not exist
    Given the requested feedback record does not exist
    When an update is submitted for that record
    Then the API should return a not-found response
    And the application should show an appropriate error
```

### Feature: Delete feedback

```gherkin
Feature: Delete feedback

  Scenario: User deletes an existing feedback record
    Given a feedback record exists in the feedback list
    When the user chooses to delete that record
    And the delete operation succeeds
    Then the record should no longer appear in the feedback list

  Scenario: User deletes a feedback record that does not exist
    Given the requested feedback record does not exist
    When a delete request is submitted for that record
    Then the API should return a not-found response
    And the application should handle the response gracefully
```

### Feature: API validation and error handling

```gherkin
Feature: API validation and error handling

  Scenario: API rejects an invalid feedback request
    Given the feedback API is available
    When the API receives a request with invalid required fields
    Then the API should return a client error response
    And the response should describe the validation failure
    And no invalid feedback record should be created

  Scenario: API handles an unexpected server error
    Given the feedback API encounters an unexpected error
    When the client sends a request
    Then the API should return a server error response
    And the application should handle the error without crashing
```

## 6. Non-functional Requirements

- Keep frontend and backend responsibilities separated.
- Use environment configuration for deployment-specific API settings; do not hard-code secrets.
- Do not commit credentials, `.env` files, generated deployment ZIPs, `node_modules`, or Terraform state.
- Serve the frontend over HTTPS through CloudFront.
- Route API requests through the CloudFront `/feedback*` behavior to the backend.
- Ensure API requests are not cached by CloudFront.
- Verify the deployed application after each release.

## 7. Architecture and Deployment Plan

### Request flow

1. The user opens the React application through CloudFront.
2. CloudFront serves the static frontend files from the S3 bucket.
3. The frontend sends `/feedback` API requests to the same CloudFront domain.
4. The CloudFront `/feedback*` behavior forwards API requests to the Elastic Beanstalk backend.
5. NestJS processes the request and currently stores feedback in an in-memory `Map`.

### AWS resources currently used

| Resource | Current value |
|---|---|
| AWS Region | `ap-southeast-2` |
| S3 frontend bucket | `feedback-intake-frontend-2026` |
| CloudFront distribution ID | `EKYVU75RWL5SB` |
| CloudFront domain | `d32cyucty4smu7.cloudfront.net` |
| Elastic Beanstalk application | `feedback-intake-service` |
| Elastic Beanstalk environment | `Feedback-intake-service-env` |

### Frontend deployment

Run from the frontend directory:

```bash
npm ci
npm run build
aws s3 sync dist/ s3://feedback-intake-frontend-2026/ --delete
aws cloudfront create-invalidation --distribution-id EKYVU75RWL5SB --paths "/*"
```

The frontend API client should use the relative API base URL configured for the application so API requests pass through CloudFront. Confirm the deployed CloudFront `/feedback*` behavior forwards the required methods and does not cache API responses.

### Backend deployment

Run from the backend directory:

```bash
npm ci
npm run build
```

Confirm the `Procfile` contains:

```text
web: npm run start:prod
```

Prepare a deployment ZIP containing the compiled `dist/` directory, `package.json`, `package-lock.json`, `Procfile`, and any other required runtime files at the ZIP root. Exclude secrets and local development files. Upload the ZIP as a new, uniquely named Elastic Beanstalk application version and deploy it to `Feedback-intake-service-env`.

### Verification

- Confirm the frontend loads over HTTPS.
- Confirm `GET /feedback` works through the CloudFront domain.
- Submit feedback and verify it appears in the list.
- Reload the list and verify the latest API response is shown.
- Update a feedback status and verify the change.
- Delete a feedback record and verify it is removed from the list.
- Check browser console, backend logs, and AWS environment health if a check fails.

### Rollback

If a backend deployment fails, deploy the previous known-good Elastic Beanstalk application version to the environment. Wait for the environment to become healthy and repeat the API verification checks.

## 8. Risks and Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| In-memory storage is lost on restart/replacement | Feedback records are not durable | Document the limitation; introduce a persistent database before production use |
| Incorrect CloudFront API behavior | API requests may fail with routing or method errors | Verify origin, path pattern, allowed methods, origin request policy, and disabled caching |
| Frontend uses an incorrect API base URL | Browser requests may fail or cause mixed-content issues | Use the intended relative API URL and verify the production build configuration |
| Deployment ZIP has an incorrect folder structure | Elastic Beanstalk may fail to start the app | Inspect the ZIP contents before uploading |
| A new release introduces a regression | Application may become unavailable | Keep uniquely labeled known-good versions and use the rollback procedure |

## 9. Testing Strategy

- Frontend: verify form visibility, input validation, submission feedback, list rendering, reload, status update, and delete behavior.
- Backend: test successful requests, invalid input, missing records, and unexpected errors.
- Integration: verify the frontend communicates with the NestJS API through CloudFront.
- Deployment smoke test: verify the production frontend, API route, and core feedback workflows after deployment.
- Acceptance tests: use the Gherkin scenarios in Section 5 as the source for test cases.

## 10. Related Documentation

- `DECISIONS.md` — architecture and implementation decision log.
