import { useLocale, useTranslations } from "next-intl";
import Assembly from "@/components/site/Assembly";
import JointLink from "@/components/site/JointLink";
import SentinelLauncher from "@/components/site/SentinelLauncher";
import { CONTACT_EMAIL, SENTINEL_ENABLED, mailto } from "@/lib/contact";
import styles from "@/components/site/site.module.css";

const STEPS = ["listen", "try", "run"] as const;

const WORK_LINKS = {
  ferrematica: "https://ferrematica.vercel.app",
  conidia: "https://github.com/FedeiaTech/conidia",
  organyzer: "https://organyzer.web.app",
  neural: "https://github.com/FedeiaTech/neural-connect-game",
};

function workLink(href: string) {
  return function WorkLink(chunks: React.ReactNode) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {chunks}
      </a>
    );
  };
}

export default function HomePage() {
  const t = useTranslations();
  const locale = useLocale();
  const otherLocale = locale === "es" ? "en" : "es";

  return (
    <>
      <div className={styles.field}>
        <header className={styles.header}>
          <a href={`/${locale}`} className={styles.logo} aria-label="IA Tech" translate="no">
            <span>IA</span>
            <span>Tech</span>
          </a>
          <nav aria-label={t("nav.label")}>
            <a href="#method" className={styles.wideOnly}>{t("nav.method")}</a>
            <a href="#contact">{t("nav.contact")}</a>
            <a href={`/${otherLocale}`} hrefLang={otherLocale} lang={otherLocale}>
              {t("common.switchLanguage")}
            </a>
          </nav>
        </header>

        <main id="main-content">
          <section className={styles.hero}>
            <div className={styles.intro}>
              <h1>{t("hero.title")}</h1>
              <p>{t("hero.lead")}</p>
            </div>
            <Assembly />
          </section>

          <section id="method" className={styles.method}>
            <h2>{t("method.title")}</h2>
            <ol className={styles.steps}>
              {STEPS.map((step) => (
                <li key={step}>
                  <h3>{t(`method.${step}Title`)}</h3>
                  <p>{t(`method.${step}Desc`)}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.work}>
            <h2>{t("work.title")}</h2>{" "}
            <p>
              {t.rich("work.text", {
                ferrematica: workLink(WORK_LINKS.ferrematica),
                conidia: workLink(WORK_LINKS.conidia),
                organyzer: workLink(WORK_LINKS.organyzer),
                neural: workLink(WORK_LINKS.neural),
              })}
            </p>
          </section>

          <section id="contact" className={styles.contact}>
            <div>
              <h2>{t("contact.title")}</h2>
              <p>{t("contact.desc")}</p>
            </div>
            <div className={styles.contactActions}>
              <JointLink href={mailto(t("contact.mailSubject"))} tone="dark">
                {t("contact.button")}
              </JointLink>
              <p className={styles.email} translate="no">{CONTACT_EMAIL}</p>
              {SENTINEL_ENABLED && <SentinelLauncher />}
            </div>
          </section>
        </main>

        <footer className={styles.footer}>
          <p>© {new Date().getFullYear()} IA Tech</p>
          <p>{t("footer.place")}</p>
        </footer>
      </div>
    </>
  );
}
