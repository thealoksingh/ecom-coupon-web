
import emailjs from "@emailjs/browser";
import { emailKeys } from "./key";

export const sendEmail = async (title, description) => {
  const emailData = { title, description };

  console.log("Email Payload:", emailData);

  try {
    const response = await emailjs.send(
      emailKeys.serviceId,
      emailKeys.templateId,
      emailData,
      emailKeys.publicKey
    );

    console.log("Email sent successfully:", response);
    return true;
  } catch (error) {
    console.error("Email sending failed:", error);
    console.log("Failed Email Payload:", emailData);
    return false;
  }
};
