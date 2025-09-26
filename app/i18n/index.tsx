import type { PropsWithChildren } from "react";
import i18n from "i18next";
import { initReactI18next, useTranslation } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import type { Locale } from "./en";
import en from "./en";
import ar from "./ar";

const defaultNS = "messages";
const locales = {
  [en.tag]: en,
  [ar.tag]: ar,
} as const;

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    returnNull: false,
    fallbackLng: en.tag,
    defaultNS,
    interpolation: {
      escapeValue: false,
      prefix: "{",
      suffix: "}",
    },
    detection: {
      lookupLocalStorage: "locale",
      caches: ["localStorage"],
    },
    resources: locales,
  });

declare module "i18next" {
  interface CustomTypeOptions {
    returnNull: false;
    defaultNS: typeof defaultNS;
    resources: typeof locales;
  }
}

function I18nProvider({ children }: PropsWithChildren<{}>) {
  return <>{children}</>;
}

type LocaleMessagesKey<T extends string> = T extends `${infer Key}_zero`
  ? Key
  : T extends `${infer Key}_one`
  ? Key
  : T extends `${infer Key}_two`
  ? Key
  : T extends `${infer Key}_few`
  ? Key
  : T extends `${infer Key}_many`
  ? Key
  : T extends `${infer Key}_other`
  ? Key
  : T;
type LocaliztionKey = LocaleMessagesKey<keyof Locale["messages"]>;

function useI18n() {
  const {
    t,
    i18n: { language, changeLanguage },
  } = useTranslation(defaultNS);
  const { messages, ...locale } = locales[language] || locales[en.tag];

  return {
    t: (key: LocaliztionKey, args?: Record<string, any>): string =>
      t(key, {
        ...args,
        defaultValue: "",
      }),
    locale,
    locales,
    changeLocale: (locale: string): void => {
      changeLanguage(locale);
    },
  };
}

export { I18nProvider, useI18n };
