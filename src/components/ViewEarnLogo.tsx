import React from "react";

export function ViewEarnSymbol({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <img
      src="/favicon.svg"
      alt="ViewEarn symbol"
      className={`${className} rounded-xl shrink-0 object-contain`}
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
      <div
        className={`inline-block rounded-2xl bg-white p-2 shadow-lg ring-1 ring-amber-400/40 overflow-hidden ${className}`}
      >
        <img
          src="/brand/viewearn-logo.jpg"
          alt="ViewEarn — Turn social media views into income."
          className="w-full h-auto rounded-xl object-contain block"
        />
      </div>
    );
  }

  // Horizontal logo for headers, footers, sidebars, auth pages
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="rounded-xl bg-white p-1 shadow-sm ring-1 ring-amber-400/40 shrink-0 overflow-hidden">
        <img
          src="/brand/viewearn-logo.jpg"
          alt="ViewEarn"
          className="h-8 w-auto object-contain block"
        />
      </span>
      <span className="leading-tight hidden sm:block">
        <span className="font-extrabold text-base tracking-tight block">
          <span className={dark ? "text-white" : "text-[#071B4D]"}>View</span>
          <span className="text-[#2EC13A]">Earn</span>
        </span>
        <span className={`text-[10px] font-medium block ${dark ? "text-amber-300" : "text-[#5B6B8C]"}`}>
          Turn social media views into income.
        </span>
      </span>
    </span>
  );
}
