import { storage } from "./storage.js";
import { insertAuditRequestSchema, insertContactSchema } from "../shared/schema.js";
import { sendAuditNotificationEmail, sendContactNotificationEmail } from "./email.js";

export async function submitAuditRequest(body: unknown) {
  const validatedData = insertAuditRequestSchema.parse(body);
  const auditRequest = await storage.createAuditRequest(validatedData);
  await sendAuditNotificationEmail(validatedData);
  return auditRequest;
}

export async function listAuditRequests() {
  return storage.getAuditRequests();
}

export async function submitContact(body: unknown) {
  const validatedData = insertContactSchema.parse(body);
  const submission = await storage.createContactSubmission(validatedData);
  await sendContactNotificationEmail(validatedData);
  return submission;
}

export async function listContactSubmissions() {
  return storage.getContactSubmissions();
}
