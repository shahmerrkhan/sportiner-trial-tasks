# Sportiner Trial Tasks

Two standalone TypeScript functions built for the Sportiner notification trial. Both use mock/test data only, no production Sportiner code, database, or credentials involved.

## Setup

1. Clone this repo
2. `npm install`
3. Create a `.env` file in the root with:
RESEND_API_KEY=your_resend_api_key
(Free key from resend.com, no card required for testing)

## Running

Both functions are called directly with test data, no server required.
npx ts-node sendNotification.ts
npx ts-node sendEmail.ts

## Task 1: sendNotification

Sends a push notification with validation and a daily send limit.

- Validates `recipientToken`, `title`, and `message` are present
- Skips sending if `notificationsSentToday` is already at the limit (3/day)
- Returns one of: `success`, `skipped`, or `failed`, each with relevant detail
- Uses a mock notification service in place of a real push provider, since production access wasn't available for this trial

**Example calls:**
```typescript
sendNotification({
  recipientToken: "test_abc123",
  title: "Game tomorrow",
  message: "Winston Park, 6pm",
  notificationsSentToday: 1,
}); // success

sendNotification({
  recipientToken: "test_abc123",
  title: "Game tomorrow",
  message: "Winston Park, 6pm",
  notificationsSentToday: 3,
}); // skipped, daily limit reached

sendNotification({
  recipientToken: "",
  title: "Game tomorrow",
  message: "Winston Park, 6pm",
  notificationsSentToday: 0,
}); // failed, missing recipientToken
```

## Task 2: sendEmail

Sends a real test email through the Resend API.

- Validates `to`, `subject`, and `message` are present, and that `to` is a valid email format
- Reads the API key from `process.env.RESEND_API_KEY`, never hardcoded
- Returns `success` with an email ID, or `failed` with a reason (the API key itself is never included in any returned message)

**Example call:**
```typescript
sendEmail({
  to: "yourtestemail@gmail.com",
  subject: "Test notification",
  message: "This is a test from the Sportiner trial task",
});
```

## Testing Notes

Both functions were tested manually with the example calls above, covering a success case, a validation failure, and (for `sendNotification`) the daily limit being hit.

## AI Use

AI was used to help write the initial implementation and to explain concepts (async/await, Promises, TypeScript interfaces) along the way. Validation logic, the success/skipped/failed structure, and error-handling decisions were reviewed and understood before submission.

Submitted for review.
