"use client";

import { useState } from "react";
import cn from "classnames";
import { useLoginForm } from "./hooks/useLoginForm";
import { EyeIcon } from "../Icons/EyeIcon";
import { LockIcon } from "../Icons/LockIcon";
import type { LoginFormProps } from "./LoginForm.types";
import styles from "./LoginForm.module.css";

export function LoginForm({ redirectTo = "/admin" }: LoginFormProps) {
  const { password, setPassword, error, isSubmitting, handleSubmit } =
    useLoginForm({
      redirectTo,
    });
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.badge}>
        <LockIcon />
      </div>
      <h1 className={styles.heading}>Admin login</h1>
      <p className={styles.subheading}>
        Enter the shared admin password to continue.
      </p>

      {error ? (
        <p id="admin-password-error" className={styles.error} role="alert">
          {error}
        </p>
      ) : null}

      <div className={styles.field}>
        <label className={styles.label} htmlFor="admin-password">
          Password
        </label>
        <div className={styles.inputWrap}>
          <input
            id="admin-password"
            type={showPassword ? "text" : "password"}
            className={cn(styles.input, { [styles.inputError]: error })}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "admin-password-error" : undefined}
            autoFocus
            autoComplete="current-password"
          />
          <button
            type="button"
            className={styles.toggle}
            onClick={() => setShowPassword((s) => !s)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            <EyeIcon off={showPassword} />
          </button>
        </div>
      </div>

      <button
        type="submit"
        className={styles.submitButton}
        disabled={isSubmitting}
      >
        {isSubmitting ? "Checking..." : "Log in"}
      </button>
    </form>
  );
}
