"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import JointLink from "./JointLink";
import { mailto } from "@/lib/contact";
import styles from "./site.module.css";

const INTENTS = ["automate", "ai", "connect", "build", "start"] as const;
const PIECES = ["p1", "p2", "p3", "p4"] as const;

export default function Assembly() {
  const t = useTranslations("hero");
  const [intent, setIntent] = useState<(typeof INTENTS)[number]>("automate");
  const label = t(`intents.${intent}.label`);

  return (
    <>
      <fieldset className={styles.intents}>
        <legend>{t("question")}</legend>
        <div className={styles.options}>
          {INTENTS.map((id) => (
            <label key={id} className={styles.option}>
              <input
                type="radio"
                name="intent"
                value={id}
                checked={intent === id}
                onChange={() => setIntent(id)}
              />
              <span>{t(`intents.${id}.label`)}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* The key remounts the pieces so they slide back together on each choice */}
      <ol key={intent} className={styles.pieces}>
        {PIECES.map((piece) => (
          <li key={piece}>{t(`intents.${intent}.${piece}`)}</li>
        ))}
      </ol>

      <div className={styles.outcome}>
        <p aria-live="polite">{t(`intents.${intent}.desc`)}</p>
        <JointLink href={mailto(label)} tone="light">
          {t("cta")}
        </JointLink>
      </div>
    </>
  );
}
