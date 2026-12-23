export default function CourseFaq({
  items,
  heading = 'Preguntas frecuentes',
}: {
  items: { q: string; a: string }[];
  heading?: string;
}) {
  return (
    <section className="course-faq" aria-labelledby="course-faq-heading">
      <h2 id="course-faq-heading" className="page-title text-2xl sm:text-3xl">
        {heading}
      </h2>
      <div className="course-faq__list">
        {items.map((item) => (
          <details key={item.q} className="course-faq__item">
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
