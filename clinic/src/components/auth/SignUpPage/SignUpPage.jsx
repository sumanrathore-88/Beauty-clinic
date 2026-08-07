"use client";

import { useState } from "react";

import Link from "next/link";

import { useRouter } from "next/navigation";

import { useDispatch } from "react-redux";

import { useForm } from "react-hook-form";

import { yupResolver } from "@hookform/resolvers/yup";

import {
  FiEye,
  FiEyeOff,
} from "react-icons/fi";

import { toast } from "react-toastify";

import { register as registerUser } from "@/store/slices/authSlice";

import { signUpSchema } from "../validation";

import AuthBanner from "../AuthBanner/AuthBanner";
import SocialLogin from "../SocialLogin/SocialLogin";

import styles from "./SignUpPage.module.scss";

export default function SignUpPage() {
  const dispatch = useDispatch();

  const router = useRouter();

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(signUpSchema),
  });

  const onSubmit = (data) => {
    dispatch(
      registerUser({
        id: Date.now(),
        name: data.fullName,
        email: data.email,
        phone: data.phone,
        role: "Admin",
      })
    );

    toast.success(
      "Account Created Successfully"
    );

    router.push("/dashboard");
  };

  return (
    <section className={styles.page}>
      <AuthBanner
        title="Create Account"
        subtitle="Join Byutie Beauty Clinic Dashboard."
      />

      <div className={styles.formArea}>
        <div className={styles.formCard}>
          <h2>Create Account</h2>

          <p>
            Fill in your details to get
            started.
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className={styles.field}>
              <label>Full Name</label>

              <input
                type="text"
                placeholder="John Smith"
                {...register("fullName")}
              />

              <small>
                {errors.fullName?.message}
              </small>
            </div>

            <div className={styles.field}>
              <label>Email</label>

              <input
                type="email"
                placeholder="john@example.com"
                {...register("email")}
              />

              <small>
                {errors.email?.message}
              </small>
            </div>

            <div className={styles.field}>
              <label>Phone</label>

              <input
                type="text"
                placeholder="+91 9876543210"
                {...register("phone")}
              />

              <small>
                {errors.phone?.message}
              </small>
            </div>

            <div className={styles.field}>
              <label>Password</label>

              <div className={styles.password}>
                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  {...register("password")}
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                >
                  {showPassword ? (
                    <FiEyeOff />
                  ) : (
                    <FiEye />
                  )}
                </button>
              </div>

              <small>
                {errors.password?.message}
              </small>
            </div>

            <div className={styles.field}>
              <label>
                Confirm Password
              </label>

              <div className={styles.password}>
                <input
                  type={
                    showConfirmPassword
                      ? "text"
                      : "password"
                  }
                  {...register(
                    "confirmPassword"
                  )}
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(
                      !showConfirmPassword
                    )
                  }
                >
                  {showConfirmPassword ? (
                    <FiEyeOff />
                  ) : (
                    <FiEye />
                  )}
                </button>
              </div>

              <small>
                {
                  errors.confirmPassword
                    ?.message
                }
              </small>
            </div>

            <label className={styles.checkbox}>
              <input
                type="checkbox"
                {...register("terms")}
              />

              I agree to the Terms &
              Conditions
            </label>

            <small className={styles.error}>
              {errors.terms?.message}
            </small>

            <button
              className={styles.signup}
            >
              Create Account
            </button>
          </form>

          <SocialLogin />

          <div className={styles.login}>
            Already have an account?

            <Link href="/signin">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}