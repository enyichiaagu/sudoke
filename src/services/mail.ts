import nodemailer from "nodemailer";

const { GOOGLE_USER_EMAIL, GOOGLE_APP_PASSWORD } = import.meta.env;

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: GOOGLE_USER_EMAIL,
    pass: GOOGLE_APP_PASSWORD,
  },
});

export { transporter };
