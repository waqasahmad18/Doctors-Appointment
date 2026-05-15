import React, { useState } from "react";

const PasswordInput = ({
  value,
  onChange,
  placeholder = "enter your password",
  required = true,
  minLength,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="auth-field auth-password-field">
      <input
        type={showPassword ? "text" : "password"}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        minLength={minLength}
        autoComplete={minLength ? "new-password" : "current-password"}
      />
      <button
        type="button"
        className="auth-password-toggle"
        onClick={() => setShowPassword((prev) => !prev)}
        aria-label={showPassword ? "Hide password" : "Show password"}
        tabIndex={-1}
      >
        <i
          className={
            showPassword ? "fa-solid fa-eye-slash" : "fa-solid fa-eye"
          }
        />
      </button>
    </div>
  );
};

export default PasswordInput;
