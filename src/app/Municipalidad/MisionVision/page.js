import React from "react";
import "./Mision.css";

export default function MisionVision() {
  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "auto" }}>
      <h1 style={{ textAlign: "center", color: "#2c3e50" }}>
        Misión, Visión y Valores
      </h1>

      {/* Misión */}
      <section>
        <h2 style={{ color: "#2980b9" }}>Misión</h2>
        <p>
          Liderar el proceso de desarrollo integral y armónico del distrito, con
          la participación organizada de la población vía concertación,
          priorizando la actividad agropecuaria en los principales mercados de
          consumo.
        </p>
      </section>

      {/* Visión */}
      <section>
        <h2 style={{ color: "#27ae60" }}>Visión</h2>
        <p>
          En el 2025, el Distrito de Ocoruro será un espacio de concertación
          interinstitucional con una base económica productiva en crecimiento,
          utilizando técnicas de producción agroecológicas y posicionando su
          producción agropecuaria en los principales mercados.
        </p>
        <p>
          Se habrá reducido significativamente la pobreza extrema, brindando
          acceso a salud y educación de calidad con equidad. Además, se
          aprovecharán racionalmente los recursos naturales y turísticos para el
          desarrollo sostenible del distrito.
        </p>
      </section>

      {/* Valores */}
      <section>
        <h2 style={{ color: "#8e44ad" }}>Valores Institucionales</h2>

        <h3>Valores Morales o Conductuales</h3>
        <ul>
          <li>
            <strong>Responsabilidad:</strong> Compromiso con la labor
            encomendada.
          </li>
          <li>
            <strong>Tolerancia:</strong> Respeto a opiniones e ideas diferentes.
          </li>
          <li>
            <strong>Solidaridad:</strong> Identificación con las necesidades
            humanas.
          </li>
          <li>
            <strong>Calidez:</strong> Trato amable y empático con los
            ciudadanos.
          </li>
          <li>
            <strong>Esmero:</strong> Actitud positiva y esmerada en el trabajo.
          </li>
        </ul>

        <h3>Valores Corporativos</h3>
        <ul>
          <li>
            <strong>Compromiso:</strong> Identificación con los objetivos
            municipales.
          </li>
          <li>
            <strong>Empatía:</strong> Relación cercana con trabajadores y
            ciudadanos.
          </li>
          <li>
            <strong>Liderazgo institucional:</strong> Dirección enfocada en el
            cambio y la motivación.
          </li>
          <li>
            <strong>Trabajo en equipo:</strong> Búsqueda de soluciones en
            conjunto.
          </li>
          <li>
            <strong>Proactividad:</strong> Agilidad y dinamismo en la gestión.
          </li>
          <li>
            <strong>Transparencia:</strong> Gestión abierta y acceso a la
            información.
          </li>
          <li>
            <strong>Principio de autoridad:</strong> Capacidad de convocatoria y
            liderazgo participativo.
          </li>
        </ul>
      </section>
    </div>
  );
}
