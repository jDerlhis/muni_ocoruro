import React from "react";
import Link from "next/link";

export default function Gerencias() {
  return (
    <div>
      <ul>
        <li>
          <Link href="Gerencias/Administracion">
            Oficina General de Administracion
          </Link>
        </li>
        <li>
          <Link href="Gerencias/DesarrolloEconomico">
            Gerencia de Desarrollo Económico
          </Link>
        </li>
        <li>
          <Link href="Gerencias/DesarrolloSocial">
            Gerencia de Desarrollo Social
          </Link>
        </li>
        <li>
          <Link href="Gerencias/DesarrolloTerritorial">
            Gerencia de Desarrollo Territorial e Infraestructura
          </Link>
        </li>
        <li>
          <Link href="Gerencias/GerenciaMunicipal">Gerencia Municipal</Link>
        </li>
        <li>
          <Link href="Gerencias/GestionAmbiental">
            Gerencia de Gestión Ambiental y Servicios Municipales
          </Link>
        </li>
        <li>
          <Link href="Gerencias/PlaneamientoPresupuesto">
            Oficina General de Planeamiento y presupuesto
          </Link>
        </li>
        <li>
          <Link href="Gerencias/ServicioPublico">
            Gerencia de Servicios Públicos al Ciudadano
          </Link>
        </li>
      </ul>
      <Link href="/">Volver a Gerencia</Link>
    </div>
  );
}
