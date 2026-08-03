// types.ts
export interface NotificationInput {
  recipientToken: string;
  title: string;
  message: string;
  destination?: string;
  notificationsSentToday: number;
}

export type NotificationResult =
  | { status: "success"; id: string }
  | { status: "skipped"; reason: string }
  | { status: "failed"; reason: string };

// sendNotification.ts
import { NotificationInput, NotificationResult } from "./types";

const DAILY_LIMIT = 3;

export async function sendNotification(
  input: NotificationInput
): Promise<NotificationResult> {
  const { recipientToken, title, message, destination, notificationsSentToday } = input;

  if (!recipientToken || !title || !message) {
    return { status: "failed", reason: "Missing required fields (recipientToken, title, message)" };
  }

  if (notificationsSentToday >= DAILY_LIMIT) {
    return { status: "skipped", reason: `Daily limit of ${DAILY_LIMIT} notifications reached` };
  }

  const payload = {
    to: recipientToken,
    notification: { title, body: message },
    data: destination ? { destination } : undefined,
  };

  try {
    const result = await mockSendToNotificationService(payload);
    return { status: "success", id: result.id };
  } catch (err) {
    return { status: "failed", reason: err instanceof Error ? err.message : "Unknown error" };
  }
}

// mock test API standing in for a real push provider
async function mockSendToNotificationService(payload: any): Promise<{ id: string }> {
  await new Promise((r) => setTimeout(r, 50));
  if (!payload.to.startsWith("test_")) {
    throw new Error("Invalid test token — must start with 'test_'");
  }
  return { id: `mock_${Date.now()}` };
}