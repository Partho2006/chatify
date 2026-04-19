import { Resend } from "resend";
import { ENV } from "./env.js";

export const resendClient = new Resend(ENV.RESEND_API_KEY);

export const sender = {
  email: ENV.EMAIL_FROM,
  name: ENV.EMAIL_FROM_NAME,
};

// export const resendClient = {
//   emails: {
//     send: async () => {
//       console.log("Email skipped");
//       return { data: null, error: null };
//     },
//   },
// };

// export const sender = {
//   email: "onboarding@resend.dev",
//   name: "Mingle",
// };