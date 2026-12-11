"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import styles from "./site.module.css";

const SentinelChat = dynamic(() => import("@/components/agent/SentinelChat"), {
  ssr: false,
});

export default function SentinelLauncher() {
  const t = useTranslations("contact");
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" className={styles.textButton} onClick={() => setOpen(true)}>
        {t("assistant")}
      </button>
      <SentinelChat open={open} onClose={() => setOpen(false)} />
    </>
  );
}
