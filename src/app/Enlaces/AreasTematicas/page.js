import React from "react";
import Link from "next/link";

export default function AreasTematicas() {
  return (
    <div>
      <ul>
        <li>
          <Link href="AreasTematicas/Consultapredial">Acreditacion</Link>
        </li>
        <li>
          <Link href="AreasTematicas/InstitutoVial">Audiencia publica</Link>
        </li>
        <li>
          <Link href="AreasTematicas/Formatos">codigo de etica</Link>
        </li>
        <li>
          <Link href="AreasTematicas/Gobierno">coimunicados</Link>
        </li>
        <li>
          <Link href="AreasTematicas/Vigilancia">contraloria</Link>
        </li>
        <li>
          <Link href="AreasTematicas/Expediente">Emergencia</Link>
        </li>
        <li>
          <Link href="AreasTematicas/Sencico">galeria</Link>
        </li>
        <li>
          <Link href="AreasTematicas/Sección4">mejoramiento</Link>
        </li>
        <li>
          <Link href="AreasTematicas/Cotizaciones">Mesa</Link>
        </li>
        <li>
          <Link href="AreasTematicas/Elecciones">Obras</Link>
        </li>
      </ul>
      <Link href="./">Volver a Areas Tematicas</Link>
    </div>
  );
}
