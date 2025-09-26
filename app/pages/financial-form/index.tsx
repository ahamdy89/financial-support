import { Button, Form, Steps, Card } from "antd";
import { useState } from "react";
import { useSearchParams, useNavigate, Link } from "react-router";
import Step1Items from "./step1";
import Step2Items from "./step2";
import Step3Items from "./step3";
import { submitApplication } from "../../services/submissions";
import { useI18n } from "~/i18n";
import { SuccessCard } from "~/components/SuccessCard";

const FinancialForm = () => {
  const [current, setCurrent] = useState(0);
  const [form] = Form.useForm();
  const [submitting, setSubmitting] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { t } = useI18n();

  const isSuccess = searchParams.get("application-success") === "true";

  const items = [
    {
      title: <span>{t("PERSNOAL_INFO")}</span>,
    },
    {
      title: <span>{t("BACKGROUND_INFO")}</span>,
    },
    {
      title: <span>{t("FINANCIAL_INFO")}</span>,
    },
  ];

  const stepFieldNames: string[][] = [
    [
      "name",
      "nationalId",
      "dob",
      "gender",
      "address",
      "phone",
      "email",
      "country",
      "state",
      "city",
    ],
    [
      "maritalStatus",
      "dependents",
      "employmentStatus",
      "monthlyIncome",
      "housingStatus",
    ],
    ["financialSituation", "employmentCircumstances", "applicationReason"],
  ];

  const next = async () => {
    try {
      await form.validateFields(stepFieldNames[current]);
      setCurrent(current + 1);
    } catch {}
  };

  const prev = () => {
    setCurrent(current - 1);
  };

  const onFinish = async (values: any) => {
    try {
      setSubmitting(true);
      await submitApplication(values);
      form.resetFields();
      setCurrent(0);
      navigate("/get-started?application-success=true");
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (isSuccess) {
    return <SuccessCard />;
  }

  return (
    <section
      className="mx-auto max-w-4xl"
      aria-labelledby="financial-form-heading"
    >
      <div className="mb-8">
        <h1
          id="financial-form-heading"
          className="text-2xl sm:text-3xl font-semibold tracking-tight"
        >
          {t("FINANCIAL_ASSISTANCE_APPLICATION")}
        </h1>
        <p className="text-gray-600 mt-2">{t("FILL_IN_THE_STEPS")}</p>
      </div>
      <div className="rounded-2xl border bg-white shadow-sm p-4 sm:p-6">
        <div
          className="px-1 my-8 sm:px-2"
          role="navigation"
          aria-label="Application steps"
        >
          <Steps current={current} items={items} />
        </div>
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          preserve
          className="mt-6"
          aria-describedby="financial-form-heading"
        >
          <div
            role="region"
            aria-labelledby="step-1-title"
            style={{ display: current === 0 ? "block" : "none" }}
          >
            <Step1Items />
          </div>
          <div
            role="region"
            aria-labelledby="step-2-title"
            style={{ display: current === 1 ? "block" : "none" }}
          >
            <Step2Items />
          </div>
          <div
            role="region"
            aria-labelledby="step-3-title"
            style={{ display: current === 2 ? "block" : "none" }}
          >
            <Step3Items form={form} />
          </div>
          <div
            className="mt-6 flex flex-wrap gap-3 justify-end"
            role="group"
            aria-label="Form navigation"
          >
            {current > 0 && (
              <Button onClick={() => prev()} aria-label="Go to previous step">
                {t("PREVIOUS")}
              </Button>
            )}
            {current < items.length - 1 && (
              <Button
                type="primary"
                onClick={() => next()}
                aria-label="Go to next step"
              >
                {t("NEXT")}
              </Button>
            )}
            {current === items.length - 1 && (
              <Button
                type="primary"
                htmlType="submit"
                loading={submitting}
                aria-label="Submit application"
              >
                {t("SUBMIT")}
              </Button>
            )}
          </div>
        </Form>
      </div>
    </section>
  );
};

export default FinancialForm;
