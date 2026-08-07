"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useDispatch } from "react-redux";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { FiEye, FiEyeOff } from "react-icons/fi";

import { toast } from "react-toastify";

import { login } from "@/store/slices/authSlice";

import { signInSchema } from "../validation";

import AuthBanner from "../AuthBanner/AuthBanner";
import SocialLogin from "../SocialLogin/SocialLogin";

import styles from "./SignInPage.module.scss";

export default function SignInPage() {
  const router = useRouter();

  const dispatch = useDispatch();

  const [showPassword, setShowPassword] =
    useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(signInSchema),
  });

  const onSubmit = (data) => {
    dispatch(
      login({
        id: 1,
        name: "Anahera Jones",
        email: data.email,
        role: "Admin",
      })
    );

    toast.success("Login Successful");

    router.push("/dashboard");
  };

  return (
    <section className={styles.page}>
      <AuthBanner
        title="Welcome Back"
        subtitle="Sign in to continue managing your beauty clinic."
      />

      <div className={styles.formArea}>
        <div className={styles.formCard}>
          <h2>Sign In</h2>

          <p>
            Enter your credentials to continue.
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className={styles.field}>
              <label>Email</label>

              <input
                type="email"
                placeholder="Enter email"
                {...register("email")}
              />

              <small>
                {errors.email?.message}
              </small>
            </div>

            <div className={styles.field}>
              <label>Password</label>

              <div
                className={styles.password}
              >
                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Enter password"
                  {...register(
                    "password"
                  )}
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

            <div className={styles.options}>
              <label>
                <input type="checkbox" />

                Remember Me
              </label>

              <Link href="/forgot-password">
                Forgot Password?
              </Link>
            </div>

            <button
              className={styles.login}
            >
              Sign In
            </button>
          </form>

          <SocialLogin />

          <div className={styles.signup}>
            Don't have an account?

            <Link href="/signup">
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}