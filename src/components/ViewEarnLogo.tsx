import React from "react";

export function ViewEarnSymbol({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <img
      src="/favicon.svg"
      alt="ViewEarn symbol"
      className={`${className} rounded-xl shrink-0 object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.35)]`}
    />
  );
}

export function ViewEarnLogo({
  variant = "horizontal",
  dark = false,
  className = "",
}: {
  variant?: "full" | "horizontal" | "symbol";
  dark?: boolean;
  className?: string;
}) {
  if (variant === "symbol") {
    return <ViewEarnSymbol className={className || "w-9 h-9"} />;
  }

  if (variant === "full") {
    return (
      <div className={`inline-block ${className}`}>
        <img
          src="/brand/viewearn-logo.png"
          alt="ViewEarn — Turn social media views into income."
          className="w-full h-auto object-contain block drop-shadow-[0_18px_32px_rgba(0,0,0,0.55)]"
        />
      </div>
    );
  }

  // Transparent full logo with crisp drop shadow for headers, footers, sidebars, and auth pages
  return (
    <span className={`inline-flex items-center ${className}`}>
      <img
        src="/brand/viewearn-logo.png"
        alt="ViewEarn — Turn social media views into income."
        className={`h-11 w-auto object-contain block ${
          dark
            ? "drop-shadow-[0_4px_14px_rgba(255,255,255,0.22)] drop-shadow-[0_8px_18px_rgba(0,0,0,0.6)]"
            : "drop-shadow-[0_6px_14px_rgba(7,27,77,0.25)]"
        }`}
      />
    </span>
  );
}
