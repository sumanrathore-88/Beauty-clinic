"use client";

import Link from "next/link";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { toast } from "react-toastify";

import AuthBanner from "../AuthBanner/AuthBanner";

import { forgotPasswordSchema } from "../validation";

import styles from "./ForgotPasswordPage.module.scss";

export default function ForgotPasswordPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(
      forgotPasswordSchema
    ),
  });

  const onSubmit = (data) => {
    console.log(data);

    toast.success(
      "Password reset link sent successfully."
    );

    reset();
  };

  return (
    <section className={styles.page}>
      <AuthBanner
        title="Forgot Password?"
        subtitle="Don't worry. Enter your email and we'll send you a reset link."
      />

      <div className={styles.formArea}>
        <div className={styles.formCard}>
          <h2>Forgot Password</h2>

          <p>
            Enter your registered email
            address.
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className={styles.field}>
              <label>Email Address</label>

              <input
                type="email"
                placeholder="Enter your email"
                {...register("email")}
              />

              <small>
                {errors.email?.message}
              </small>
            </div>

            <button
              type="submit"
              className={styles.submit}
            >
              Send Reset Link
            </button>
          </form>

          <div className={styles.back}>
            <Link href="/signin">
              ← Back to Sign In
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}