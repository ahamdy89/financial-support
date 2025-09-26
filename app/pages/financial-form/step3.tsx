import {
  App,
  Form,
  Input,
  Button,
  Space,
  message,
  notification,
  type FormInstance,
} from "antd";
import { useState } from "react";
import {
  generateTextSuggestion,
  type TextGenerationRequest,
} from "../../services/openai";
import TextSuggestionModal from "../../components/TextSuggestionModal";
import { useI18n } from "~/i18n";

interface Step3ItemsProps {
  form: FormInstance;
}

export default function Step3Items({ form }: Step3ItemsProps) {
  const { t } = useI18n();
  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [suggestedText, setSuggestedText] = useState("");
  const [originalText, setOriginalText] = useState("");
  const [currentField, setCurrentField] = useState<
    TextGenerationRequest["fieldType"] | null
  >(null);
  const [fieldLabel, setFieldLabel] = useState("");
  const { notification: notificationApi } = App.useApp();

  const handleHelpMeWrite = async (
    fieldType: TextGenerationRequest["fieldType"],
    fieldLabel: string
  ) => {
    const currentValue = form.getFieldValue(fieldType) || "";

    if (!currentValue.trim()) {
      notificationApi.warning({
        message: `Please write something in "${fieldLabel}" before using Help Me Write`,
        placement: "bottom",
      });
      return;
    }

    try {
      setLoading(true);
      setError(undefined);
      setCurrentField(fieldType);
      setFieldLabel(fieldLabel);
      setOriginalText(currentValue);

      const response = await generateTextSuggestion({
        fieldType,
        userInput: currentValue,
      });

      if (response.success && response.text) {
        setSuggestedText(response.text);
        setModalVisible(true);
      } else {
        setError(response.error || "Failed to generate suggestion");
        notificationApi.error({
          message: response.error || "Failed to generate suggestion",
          placement: "bottom",
        });
      }
    } catch (err) {
      const errorMessage = "An unexpected error occurred. Please try again.";
      setError(errorMessage);
      notificationApi.error({ message: errorMessage, placement: "bottom" });
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = (text: string) => {
    if (currentField) {
      form.setFieldValue(currentField, text);
      notificationApi.success({
        message: "Text suggestion applied successfully!",
        placement: "bottom",
      });
    }
  };

  const handleEdit = (text: string) => {
    if (currentField) {
      form.setFieldValue(currentField, text);
      notificationApi.success({
        message: "Edited text applied successfully!",
        placement: "bottom",
      });
    }
  };

  const handleDiscard = () => {
    notificationApi.info({
      message: "Suggestion discarded",
      placement: "bottom",
    });
  };

  const handleModalClose = () => {
    setModalVisible(false);
    setSuggestedText("");
    setOriginalText("");
    setCurrentField(null);
    setFieldLabel("");
    setError(undefined);
  };

  return (
    <>
      <Form.Item
        name="financialSituation"
        label={t("CURRENT_FINANCIAL_SITUATION")}
        rules={[
          {
            required: true,
            message: t("CURRENT_FINANCIAL_SITUATION_INPUT_VALIDATION"),
          },
        ]}
      >
        <Input.TextArea rows={4} />
      </Form.Item>
      <div className="flex justify-end">
        <Button
          type="link"
          size="small"
          onClick={() =>
            handleHelpMeWrite(
              "financialSituation",
              t("CURRENT_FINANCIAL_SITUATION")
            )
          }
          loading={loading && currentField === "financialSituation"}
          className="text-blue-600 hover:text-blue-800"
          aria-label={`Get AI help writing ${t("CURRENT_FINANCIAL_SITUATION")}`}
          disabled={loading}
        >
          ✨ {t("HELP_ME_WRITE")}
        </Button>
      </div>

      <Form.Item
        name="employmentCircumstances"
        label={t("EMPLOYMENT_CIRCUMSTANCES")}
        rules={[
          {
            required: true,
            message: t("EMPLOYMENT_CIRCUMSTANCES_INPUT_VALIDATION"),
          },
        ]}
      >
        <Input.TextArea rows={4} />
      </Form.Item>
      <div className="flex justify-end">
        <Button
          type="link"
          size="small"
          onClick={() =>
            handleHelpMeWrite(
              "employmentCircumstances",
              t("EMPLOYMENT_CIRCUMSTANCES")
            )
          }
          loading={loading && currentField === "employmentCircumstances"}
          className="text-blue-600 hover:text-blue-800"
          aria-label={`Get AI help writing ${t("EMPLOYMENT_CIRCUMSTANCES")}`}
          disabled={loading}
        >
          ✨ {t("HELP_ME_WRITE")}
        </Button>
      </div>

      <Form.Item
        name="applicationReason"
        label={t("REASON_FOR_APPLYING")}
        rules={[
          {
            required: true,
            message: t("REASON_FOR_APPLYING_INPUT_VALIDATION"),
          },
        ]}
      >
        <Input.TextArea rows={4} />
      </Form.Item>

      <div className="flex justify-end">
        <Button
          type="link"
          size="small"
          onClick={() =>
            handleHelpMeWrite("applicationReason", t("REASON_FOR_APPLYING"))
          }
          loading={loading && currentField === "applicationReason"}
          className="text-blue-600 hover:text-blue-800"
          aria-label={`Get AI help writing ${t("REASON_FOR_APPLYING")}`}
          disabled={loading}
        >
          ✨ {t("HELP_ME_WRITE")}
        </Button>
      </div>

      {suggestedText && (
        <TextSuggestionModal
          visible={modalVisible}
          onClose={handleModalClose}
          onAccept={handleAccept}
          onEdit={handleEdit}
          onDiscard={handleDiscard}
          originalText={originalText}
          suggestedText={suggestedText}
          loading={loading}
          error={error}
          fieldLabel={fieldLabel}
        />
      )}
    </>
  );
}
