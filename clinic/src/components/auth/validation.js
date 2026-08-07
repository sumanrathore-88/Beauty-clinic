import * as yup from "yup";

/* ==========================
   Sign In
========================== */

export const signInSchema = yup.object({
  email: yup
    .string()
    .email("Please enter a valid email.")
    .required("Email is required."),

  password: yup
    .string()
    .min(
      6,
      "Password must be at least 6 characters."
    )
    .required("Password is required."),
});

/* ==========================
   Sign Up
========================== */

export const signUpSchema = yup.object({
  fullName: yup
    .string()
    .min(
      3,
      "Name must contain at least 3 characters."
    )
    .required("Full name is required."),

  email: yup
    .string()
    .email("Please enter a valid email.")
    .required("Email is required."),

  phone: yup
    .string()
    .matches(
      /^[0-9]{10}$/,
      "Enter a valid 10-digit mobile number."
    )
    .required("Phone number is required."),

  password: yup
    .string()
    .min(
      6,
      "Password must be at least 6 characters."
    )
    .matches(
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).+$/,
      "Password must contain uppercase, lowercase, and a number."
    )
    .required("Password is required."),

  confirmPassword: yup
    .string()
    .oneOf(
      [yup.ref("password")],
      "Passwords do not match."
    )
    .required("Confirm password is required."),

  terms: yup
    .boolean()
    .oneOf(
      [true],
      "Please accept the Terms & Conditions."
    ),
});

/* ==========================
   Forgot Password
========================== */

export const forgotPasswordSchema =
  yup.object({
    email: yup
      .string()
      .email(
        "Please enter a valid email."
      )
      .required("Email is required."),
  });