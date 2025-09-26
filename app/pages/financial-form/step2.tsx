import { Form, InputNumber, Radio, Select } from "antd";
import { useI18n } from "~/i18n";

const { Option } = Select;

export default function Step2Items() {
  const { t } = useI18n();

  return (
    <>
      <Form.Item
        name="maritalStatus"
        label={t("MARITAL_STATUS")}
        rules={[
          { required: true, message: t("MARITAL_STATUS_INPUT_VALIDATION") },
        ]}
      >
        <Radio.Group>
          <Radio value="single">{t("SINGLE")}</Radio>
          <Radio value="married">{t("MARRIED")}</Radio>
          <Radio value="divorced">{t("DIVORCED")}</Radio>
          <Radio value="widowed">{t("WIDOWED")}</Radio>
        </Radio.Group>
      </Form.Item>

      <Form.Item
        name="dependents"
        label={t("DEPENDENTS")}
        rules={[
          { required: true, message: t("DEPENDENTS_INPUT_VALIDATION")},
        ]}
      >
        <InputNumber min={0} max={20} style={{ width: "100%" }} />
      </Form.Item>

      <Form.Item
        name="employmentStatus"
        label={t("EMPLOYMENT_STATUS")}
        rules={[{ required: true, message: t("EMPLOYMENT_STATUS_INPUT_VALIDATION") }]}
      >
        <Select>
          <Option value="employed">Employed</Option>
          <Option value="self_employed">Self-employed</Option>
          <Option value="unemployed">Unemployed</Option>
          <Option value="student">Student</Option>
          <Option value="retired">Retired</Option>
        </Select>
      </Form.Item>

      <Form.Item
        name="monthlyIncome"
        label={t("MONTHLY_INCOM")}
        rules={[
          { required: true, message: t("MONTHLY_INCOM_INPUT_VALIDATION") },
        ]}
      >
        <InputNumber min={0} step={100} style={{ width: "100%" }} />
      </Form.Item>

      <Form.Item
        name="housingStatus"
        label={t("HOUSING_STATUS")}
        rules={[{ required: true, message: t("HOUSING_STATUS_INPUT_VALIDATION") }]}
      >
        <Select>
          <Option value="own">Own</Option>
          <Option value="rent">Rent</Option>
          <Option value="family">Live with family</Option>
          <Option value="other">Other</Option>
        </Select>
      </Form.Item>
    </>
  );
}
