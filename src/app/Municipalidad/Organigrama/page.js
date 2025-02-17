"use client";

import React from "react";

export default function Organigrama() {
  return (
    <div>
      <h1>Organigrama </h1>
      <iframe
        src="/organigrama.pdf"
        width="100%"
        height="600px"
        title="Organigrama PDF"
      />
    </div>
  );
}
