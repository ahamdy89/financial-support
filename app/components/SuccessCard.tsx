import { Card } from "antd";
import { Link } from "react-router";
import styles from "./SuccessCard.module.css";
import { useI18n } from "~/i18n";

export const SuccessCard = () => {
  const { t } = useI18n();

  return (
    <div className="flex justify-center p-4">
      <Card className="max-w-2xl w-full">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center">
            <svg
              className="w-8 h-8 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-semibold text-gray-900">
            {t("APPLICATION_SUBMITTED_SUCCESSFULLY")}
          </h2>
          <p className="text-gray-600">{t("THANK_YOU_MESSAGE")}</p>
          <p className="text-gray-600">
            {t("TRACK_APPLICATION_STATUS_MESSAGE")}
          </p>
          <div className="pt-4">
            <Link to="/" className={styles.primaryButton}>
              {t("RETURN_TO_HOME")}
            </Link>
          </div>
        </div>
      </Card>
    </div>
  );
};
