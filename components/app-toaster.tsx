"use client";

import { Toaster } from "react-hot-toast";

/** Global toast host, styled with design tokens. */
export function AppToaster() {
  return (
    <Toaster
      position="top-center"
      toastOptions={{
        style: {
          fontFamily: "var(--font-sans)",
          fontSize: "var(--text-body)",
          color: "var(--ink)",
          background: "var(--surface)",
          border: "1px solid var(--line-soft)",
          borderRadius: "var(--r-lg)",
          boxShadow: "var(--shadow-sm)",
          padding: "12px 16px",
        },
        error: { iconTheme: { primary: "var(--error-solid)", secondary: "var(--surface)" } },
        success: { iconTheme: { primary: "var(--success-solid)", secondary: "var(--surface)" } },
      }}
    />
  );
}
