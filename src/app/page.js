"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import styles from "./Home.module.css";

export default function Home() {
  const [openMenu, setOpenMenu] = useState(null);

  const toggleMenu = (menu) => {
    setOpenMenu((prevMenu) => (prevMenu === menu ? null : menu));
  };

  return (
    <div className={styles.container}>
      {/* Barra de navegación */}
      <nav className={styles.navbar}>
        {/* Logo */}
        <div className={styles.logo}>
          <Image
            src="/ocoruro1.png"
            alt="Logo Municipalidad de Ocoruro"
            width={50}
            height={50}
          />
          <span>**Municipalidad Distrital de OCORURO**</span>
        </div>

        {/* Menú de navegación */}

        <ul className={styles.navLinks}>
          {/* Municipalidad */}
          <li
            onMouseEnter={() => toggleMenu("Municipalidad")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <Link href="/Municipalidad">Municipalidad ⬇</Link>
            {openMenu === "Municipalidad" && (
              <ul className={styles.dropdownMenu}>
                <li>
                  <Link href="/Municipalidad/BalanceSemestral">
                    Balance Semestral
                  </Link>
                </li>
                <li>
                  <Link href="/Municipalidad/ConsejoMunicipal">
                    Consejo Municipal
                  </Link>
                </li>
                <li>
                  <Link href="/Municipalidad/Convocatoria">Convocatoria</Link>
                </li>
                <li>
                  <Link href="/Municipalidad/Declaraciones">Declaraciones</Link>
                </li>
                <li>
                  <Link href="/Municipalidad/DocumentoGestion">
                    Documento de Gestión
                  </Link>
                </li>
                <li>
                  <Link href="/Municipalidad/MisionVision">
                    Misión y Visión
                  </Link>
                </li>
                <li>
                  <Link href="/Municipalidad/Organigrama">Organigrama</Link>
                </li>
                <li>
                  <Link href="/Municipalidad/RendicionCuenta">
                    Rendición de Cuentas
                  </Link>
                </li>
              </ul>
            )}
          </li>

          {/* Inicio */}
          <li
            onMouseEnter={() => toggleMenu("inicio")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <Link href="/inicio">Inicio ⬇</Link>
            {openMenu === "inicio" && (
              <ul className={styles.dropdownMenu}>
                <li>
                  <Link href="/historia">Historia</Link>
                </li>
              </ul>
            )}
          </li>

          {/* Gerencias */}
          <li
            onMouseEnter={() => toggleMenu("gerencias")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <Link href="/gerencias">Gerencias ⬇</Link>
            {openMenu === "gerencias" && (
              <ul className={styles.dropdownMenu}>
                <li>
                  <Link href="/Gerencias/Administracion">
                    Oficina General de Administracion
                  </Link>
                </li>
                <li>
                  <Link href="/Gerencias/DesarrolloEconomico">
                    Gerencia de Desarrollo Económico
                  </Link>
                </li>
                <li>
                  <Link href="/Gerencias/DesarrolloSocial">
                    Gerencia de Desarrollo Social
                  </Link>
                </li>
                <li>
                  <Link href="/Gerencias/DesarrolloTerritorial">
                    Gerencia de Desarrollo Territorial e Infraestructura
                  </Link>
                </li>
                <li>
                  <Link href="/Gerencias/GestionAmbiental">
                    Gerencia de Gestión Ambiental y Servicios Municipales
                  </Link>
                </li>
                <li>
                  <Link href="/Gerencias/PlanteamientoPresupuesto">
                    Oficina General de Planeamiento y presupuesto
                  </Link>
                </li>
                <li>
                  <Link href="/Gerencias/ServiciosPublicos">
                    Gerencia de Servicios Públicos al Ciudadano
                  </Link>
                </li>
              </ul>
            )}
          </li>

          {/* Enlaces de interés */}
          <li
            onMouseEnter={() => toggleMenu("Enlaces")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <Link href="/Enlaces">Enlaces de Interés ⬇</Link>
            {openMenu === "Enlaces" && (
              <ul className={styles.dropdownMenu}>
                <li>
                  <Link href="/Enlaces/AreasTematicas">Areas Tematicas</Link>

                  <Link href="/Enlaces/AreasTematicas/Elecciones">
                    elecciones
                  </Link>
                </li>
                <li>
                  <Link href="/Enlaces/Publicaciones"> Publicaciones </Link>
                </li>
              </ul>
            )}
          </li>
        </ul>
      </nav>

      {/* Imagen de encabezado */}
      <header className={styles.header}>
        <div className={styles.headerImage}>
          <Image
            src="/PIPI.jpg"
            alt="Vista panorámica de la Municipalidad de Ocoruro"
            fill
            quality={100}
            priority
            sizes="100vw"
            style={{ objectFit: "cover" }}
          />
        </div>
      </header>

      {/* Contenido principal */}
      <div className={styles.content}>
        <h1>Municipalidad Distrital de Ocoruro, Gestión 2023 - 2026</h1>
        <p>
          Bienvenido a la página de la Municipalidad Distrital de Ocoruro. Aquí
          encontrarás toda la información relevante.
        </p>
      </div>

      {/* Pie de página */}
      <footer className={styles.footer}>
        <p>Serenazgo: (084) 1301067 | Contacto: info@muniocoruro.gob.pe</p>
      </footer>
    </div>
  );
}
