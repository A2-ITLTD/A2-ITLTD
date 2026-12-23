"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import FloatingChat from "@/components/shared/FloatingChat";

export default function RouteAwareChrome({ children }) {
  const pathname = usePathname();
  const isDashboardRoute = pathname?.startsWith("/dashboard");
  const isLoginRoute = pathname === "/login" || pathname === "/login/";
  const isThankYouRoute =
    pathname === "/thank-you" || pathname === "/thank-you/";

  if (isDashboardRoute || isLoginRoute || isThankYouRoute) {
    return <>{children}</>;
  }

  return (
    <div className="public-site-shell">
      <Navbar />
      {children}
      <Footer />
      <FloatingChat />
    </div>
  );
}
