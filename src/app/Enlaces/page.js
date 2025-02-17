import React from "react";
import Link from "next/link";

export default function Enlaces() {
  return (
    <div>
      <ul>
        <li>
          <Link href="Enlaces/Publicaciones">PUBLICACIONES</Link>{" "}
        </li>
        <li>
          <Link href="Enlaces/AreasTematicas">Areas tematicas </Link>{" "}
        </li>
      </ul>
      <Link href="/">Volver a Municipalidad</Link>
    </div>
  );
}
