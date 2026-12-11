import { Resend } from "resend";

export const prerender = false;

const allowedTopics = new Set([
  "Planning a visit",
  "Heritage information",
  "Festival or event",
  "Feedback on this guide",
]);

function readField(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function redirectTo(request, path) {
  return Response.redirect(new URL(path, request.url), 303);
}

export async function POST({ request }) {
  let formData;

  try {
    formData = await request.formData();
  } catch (error) {
    console.error("Could not read the visitor inquiry form submission.", error);
    return redirectTo(request, "/error");
  }

  if (readField(formData, "website")) {
    return redirectTo(request, "/thanks");
  }

  const name = readField(formData, "name");
  const email = readField(formData, "email");
  const topic = readField(formData, "topic");
  const message = readField(formData, "message");
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (
    !name ||
    name.length > 120 ||
    !validEmail ||
    email.length > 254 ||
    !allowedTopics.has(topic) ||
    message.length < 10 ||
    message.length > 1500
  ) {
    return redirectTo(request, "/error");
  }

  const apiKey = import.meta.env.RESEND_API_KEY;
  const recipient = import.meta.env.CONTACT_TO_EMAIL;
  const sender = import.meta.env.RESEND_FROM_EMAIL;

  if (!apiKey || !recipient || !sender) {
    console.error("Visitor inquiry email is not configured. Set the Resend environment variables.");
    return redirectTo(request, "/error");
  }

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from: sender,
      to: [recipient],
      replyTo: email,
      subject: `Visitor guide inquiry: ${topic}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Topic: ${topic}`,
        "",
        message,
      ].join("\n"),
    });

    if (error) {
      console.error("Resend could not deliver a visitor inquiry.", error);
      return redirectTo(request, "/error");
    }
  } catch (error) {
    console.error("Resend request failed while sending a visitor inquiry.", error);
    return redirectTo(request, "/error");
  }

  return redirectTo(request, "/thanks");
}
