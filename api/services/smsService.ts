// import axios from "axios";
// import dotenv from "dotenv";

// dotenv.config();

// const SMS_API_URL = "https://api.sms.ir/v1/send/verify";

// export const sendVerificationSMS = async (mobile: string, code: string) => {
//   const apiKey = process.env.SMS_API_KEY;
//   const templateId = Number(process.env.SMS_TEMPLATE_ID);

//   if (!apiKey || !templateId)
//     throw new Error("❌ Missing SMS API credentials in .env");

//   const payload = {
//     mobile,
//     templateId,
//     parameters: [{ name: "Code", value: code }],
//   };

//   const headers = {
//     "Content-Type": "application/json",
//     Accept: "text/plain",
//     "x-api-key": apiKey,
//   };

//   try {
//     const response = await axios.post(SMS_API_URL, payload, { headers });
//     return response.data;
//   } catch (error: any) {
//     console.error("❌ SMS send error:", error.response?.data || error.message);
//     throw new Error("Failed to send verification SMS");
//   }
// };

//api/services/smsService
import fetch from "node-fetch";

export const sendVerificationSMS = async (mobile: string, code: string) => {
  if (process.env.NODE_ENV === "sandbox") {
    console.log("Sandbox Mode: Code is", code);
    return code; // در سندباکس فقط console
  }

  const apiKey = process.env.SMS_API_KEY;
  const templateId = Number(process.env.SMS_TEMPLATE_ID);

  const res = await fetch("https://api.sms.ir/v1/send/verify", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "text/plain",
      "x-api-key": apiKey || "",
    },
    body: JSON.stringify({
      mobile,
      templateId,
      parameters: [{ name: "Code", value: code }],
    }),
  });

  const data = await res.json();
  console.log("SMS Response:", data);
  return data;
};
