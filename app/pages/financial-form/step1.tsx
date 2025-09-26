import { Form, Select, Input, DatePicker, Radio } from "antd";
import dayjs from "dayjs";
import { useI18n } from "~/i18n";

const { Option } = Select;

type City = string;
type State = Record<string, City[]>;
type CountryData = Record<string, State>;

const data: CountryData = {
  USA: {
    California: ["Los Angeles", "San Francisco", "San Diego"],
    Texas: ["Houston", "Dallas", "Austin"],
  },
  Canada: {
    Ontario: ["Toronto", "Ottawa", "Hamilton"],
    Quebec: ["Montreal", "Quebec City"],
  },
  Egypt: {
    Cairo: ["Nasr City", "Heliopolis", "Maadi"],
    Alexandria: ["Smouha", "Stanley", "Montaza"],
  },
};

export default function Step1Items() {
  const cutoffDate = dayjs().subtract(18, "year").endOf("day");
  const { t } = useI18n();

  return (
    <>
      <Form.Item
        name="name"
        label={t("FULL_NAME")}
        rules={[
          { required: true, message: t("FULL_NAME_REQUIRED_VALIDATION") },
          {
            pattern: /^[A-Za-z\s]{2,}$/,
            message: t("FULL_NAME_PATTERN_VALIDATION"),
          },
        ]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        name="nationalId"
        label={t("NATIONAL_ID")}
        rules={[
          { required: true, message: t("NATIONAL_ID_REQUIRED_VALIDATION") },
          { pattern: /^\d{14}$/, message: t("NATIONAL_ID_PATTERN_VALIDATION") },
        ]}
      >
        <Input maxLength={14} />
      </Form.Item>

      <Form.Item
        name="dob"
        label={t("DATE_OF_BIRTH")}
        extra={t("DATE_OF_BIRTH_HINT")}
        rules={[
          { required: true, message: t("DATE_OF_BIRTH_INPUT_VALIDATION") },
        ]}
      >
        <DatePicker
          style={{ width: "100%" }}
          disabledDate={(current) => !!current && current > cutoffDate}
        />
      </Form.Item>

      <Form.Item
        name="gender"
        label={t("GENDER")}
        rules={[{ required: true, message: t("GENDER_INPUT_VALIDATION") }]}
      >
        <Radio.Group>
          <Radio value="male">{t("MALE")}</Radio>
          <Radio value="female">{t("FEMALE")}</Radio>
        </Radio.Group>
      </Form.Item>

      <Form.Item
        name="address"
        label={t("ADDRESS")}
        rules={[{ required: true, message: t("ADDRESS_INPUT_VALIDATION") }]}
      >
        <Input.TextArea rows={3} />
      </Form.Item>

      <Form.Item
        name="phone"
        label={t("PHONE")}
        rules={[
          { required: true, message: t("PHONE_REQUIRED_VALIDATION") },
          {
            pattern: /^\+?[0-9]{7,15}$/,
            message: t("PHONE_PATTERN_VALIDATION"),
          },
        ]}
      >
        <Input placeholder="e.g. +201234567890" />
      </Form.Item>

      <Form.Item
        name="email"
        label={t("EMAIL")}
        rules={[
          { required: true, message: t("EMAIL_REQUIRED_VALIDATION") },
          { type: "email", message: t("EMAIL_PATTERN_VALIDATION") },
        ]}
      >
        <Input placeholder="name@example.com" />
      </Form.Item>

      <Form.Item
        name="country"
        label={t("COUNTRY")}
        rules={[{ required: true, message: t("COUNTRY_INPUT_VALIDATION") }]}
      >
        <Select>
          {Object.keys(data).map((country) => (
            <Option key={country} value={country}>
              {country}
            </Option>
          ))}
        </Select>
      </Form.Item>

      <Form.Item
        noStyle
        shouldUpdate={(prev, curr) => prev.country !== curr.country}
      >
        {({ getFieldValue, setFieldsValue }) => {
          const country = getFieldValue("country") as
            | keyof CountryData
            | undefined;
          const states = country ? Object.keys(data[country] ?? {}) : [];

          return (
            <Form.Item
              name="state"
              label={t("STATE")}
              rules={[{ required: true, message: t("STATE_INPUT_VALIDATION") }]}
            >
              <Select
                disabled={!country}
                onChange={() => setFieldsValue({ city: undefined })}
              >
                {states.map((state) => (
                  <Option key={state} value={state}>
                    {state}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          );
        }}
      </Form.Item>

      <Form.Item
        noStyle
        shouldUpdate={(prev, curr) =>
          prev.country !== curr.country || prev.state !== curr.state
        }
      >
        {({ getFieldValue }) => {
          const country = getFieldValue("country") as
            | keyof CountryData
            | undefined;
          const state = getFieldValue("state") as string | undefined;
          const cities: string[] =
            country && state ? (data[country]?.[state] ?? []) : [];

          return (
            <Form.Item
              name="city"
              label={t("CITY")}
              rules={[{ required: true, message: t("CITY_INPUT_VALIDATION") }]}
            >
              <Select disabled={!state}>
                {cities.map((city) => (
                  <Option key={city} value={city}>
                    {city}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          );
        }}
      </Form.Item>
    </>
  );
}
