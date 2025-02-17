import React from "react";
import Link from "next/link";

export default function Publicaciones() {
  return (
    <div>
      <ul>
        <li>
          <Link href="Publicaciones/Acreditacion">Acreditacion</Link>
        </li>
        <li>
          <Link href="Publicaciones/AudienciaPublica">Audiencia publica</Link>
        </li>
        <li>
          <Link href="Publicaciones/CodigoEtica">codigo de etica</Link>
        </li>
        <li>
          <Link href="Publicaciones/Comunicados">coimunicados</Link>
        </li>
        <li>
          <Link href="Publicaciones/Contraloria">contraloria</Link>
        </li>
        <li>
          <Link href="Publicaciones/Emergencia">Emergencia</Link>
        </li>
        <li>
          <Link href="Publicaciones/Galeria">galeria</Link>
        </li>
        <li>
          <Link href="Publicaciones/Mejoramiento">mejoramiento</Link>
        </li>
        <li>
          <Link href="Publicaciones/Mesa">Mesa</Link>
        </li>
        <li>
          <Link href="Publicaciones/Obras">Obras</Link>
        </li>
        <li>
          <Link href="Publicaciones/Padron">Padron</Link>
        </li>
        <li>
          <Link href="Publicaciones/PublicacionesAmigables">
            Publicaciones Amigables
          </Link>
        </li>
        <li>
          <Link href="Publicaciones/SituacionBrechas">Situacion Brechas</Link>
        </li>
        <li>
          <Link href="Publicaciones/UltimasNoticias">Ultimas Noticias</Link>
        </li>
      </ul>
      <Link href="./">Volver a Publicaciones</Link>
    </div>
  );
}
