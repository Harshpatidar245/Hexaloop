"use client";

import * as React from "react";

export default function Loader() {
  return (
    <div className="site-loader" role="status" aria-live="polite" aria-label="Loading">
      <div className="site-spinner" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
