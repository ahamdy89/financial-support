import { Link } from "react-router";
import { useI18n } from "~/i18n";
import styles from "./index.module.css";
import Home from "../../../public/images/home.png";

export function Welcome() {
  const { t } = useI18n();

  return (
    <section
      className="relative overflow-hidden"
      aria-labelledby="home-hero-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="py-16 sm:py-20 lg:py-24 grid items-center gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <h1
              id="home-hero-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight"
            >
              {t("FINANCIAL_ASSISTANCE_MADE_SIMPLE")}
            </h1>
            <p className="text-base sm:text-lg text-gray-600 max-w-prose">
              {t("APPLY_SECURELY_IN_AFEW_STEPS")}
            </p>
            <div
              className="flex flex-wrap items-center gap-3"
              role="group"
              aria-label="Primary actions"
            >
              <Link
                to="/get-started"
                className={styles.primaryButton}
                aria-label="Get started with your application"
              >
                {t("GET_STARTED")}
              </Link>
            </div>
          </div>
          <div className="relative hidden lg:block" aria-hidden="true">
            <img src={Home} alt="Home picture" />
          </div>
        </div>
      </div>
    </section>
  );
}
