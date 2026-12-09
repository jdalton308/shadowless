import Button from '@/components/atoms/Button/Button';
import Eyebrow from '@/components/atoms/Eyebrow/Eyebrow';
import { cta, howToBuy as copy, links } from '@/content/copy';
import styles from './HowToBuy.module.css';

const SECTION_LINKS = {
  references: { href: links.instagramTagged, label: cta.seeTaggedPosts },
};

export default function HowToBuy() {
  return (
    <div className={styles.wrap}>
      {copy.sections.map((section, i) => {
        const link = section.link && SECTION_LINKS[section.link];
        const headingId = `how-to-buy-${section.id}`;
        return (
          <section key={section.id} id={section.id} className={styles.section} aria-labelledby={headingId}>
            <div className={styles.text}>
              <Eyebrow>{String(i + 1).padStart(2, '0')}</Eyebrow>
              <h2 id={headingId} className={styles.title}>
                {section.title}
              </h2>
              {section.notes?.map((note) => (
                <p key={note} className={styles.note}>
                  {note}
                </p>
              ))}
              {link && (
                <div className={styles.link}>
                  <Button href={link.href} variant="secondary">
                    {link.label}
                  </Button>
                </div>
              )}
            </div>
            {section.rows && (
              <ul className={styles.rows}>
                {section.rows.map((row) => (
                  <li key={row.label} className={styles.row}>
                    <span className={styles.label}>{row.label}</span>
                    <span className={styles.detail}>{row.detail}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}

      <section className={styles.questions} aria-labelledby="how-to-buy-questions">
        <h2 id="how-to-buy-questions" className={styles.title}>
          {copy.questions.title}
        </h2>
        <p className={styles.note}>{copy.questions.body}</p>
        <div className={styles.ctas}>
          <Button href={links.instagramDm}>{cta.dmOnInstagram}</Button>
          <Button href={links.email} variant="secondary">
            {cta.email}
          </Button>
        </div>
      </section>
    </div>
  );
}
