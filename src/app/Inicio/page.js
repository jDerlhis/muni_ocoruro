import React from "react";
import Link from "next/link";

export default function Inicio() {
  return (
    <div>
      <ul>
        <li>
          <Link href="/src/app"></Link>
        </li>
      </ul>
    </div>
  );
}
