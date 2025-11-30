"use client";

import React, { useEffect, useState } from "react";
import Loader from "@/components/ui/loader";

type Props = {
  children: React.ReactNode;
};

export default function ClientLayout({ children }: Props) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Keep the loader for a minimal perceived loading time
    const t = setTimeout(() => setIsLoading(false), 450);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      {isLoading && <Loader />}
      {children}
    </>
  );
}
