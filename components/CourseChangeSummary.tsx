interface CourseChangeSummaryProps {
  heading: string;
  lead: string;
  points?: readonly string[];
  guideHref: string;
  guideTitle: string;
}

/** Resumen de cambios y enlace a la norma de hoy, dentro del cuerpo de la clase. */
export default function CourseChangeSummary({
  heading,
  lead,
  points = [],
  guideHref,
  guideTitle,
}: CourseChangeSummaryProps) {
  return (
    <section className="post-body mt-8" aria-labelledby="que-cambio-en-la-clase">
      <h2 id="que-cambio-en-la-clase">{heading}</h2>
      <p>{lead}</p>
      {points.length > 0 ? (
        <ul>
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      ) : null}
      <p>
        La explicación de hoy está en{' '}
        <a href={guideHref}>{guideTitle}</a>.
      </p>
    </section>
  );
}
