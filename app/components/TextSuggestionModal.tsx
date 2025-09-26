import { Modal, Button, Input, Space, Alert, Spin } from "antd";
import { useState, useEffect } from "react";
import { useI18n } from "~/i18n";

const { TextArea } = Input;

export interface TextSuggestionModalProps {
  visible: boolean;
  onClose: () => void;
  onAccept: (text: string) => void;
  onEdit: (text: string) => void;
  onDiscard: () => void;
  originalText: string;
  suggestedText: string;
  loading?: boolean;
  error?: string;
  fieldLabel: string;
}

export default function TextSuggestionModal({
  visible,
  onClose,
  onAccept,
  onEdit,
  onDiscard,
  originalText,
  suggestedText,
  loading = false,
  error,
  fieldLabel,
}: TextSuggestionModalProps) {
  const [editedText, setEditedText] = useState(suggestedText);
  const { t } = useI18n();

  useEffect(() => {
    setEditedText(suggestedText);
  }, [suggestedText]);

  const handleAccept = () => {
    onAccept(editedText);
    onClose();
  };

  const handleEdit = () => {
    onEdit(editedText);
    onClose();
  };

  const handleDiscard = () => {
    onDiscard();
    onClose();
  };

  const handleClose = () => {
    setEditedText(suggestedText);
    onClose();
  };

  return (
    <Modal
      title={`${t("AI_WRITING_ASSISTANT")} - ${fieldLabel}`}
      open={visible}
      onCancel={handleClose}
      width={800}
      footer={null}
      destroyOnHidden
      aria-labelledby="modal-title"
      role="dialog"
    >
      <div className="space-y-4">
        {loading && (
          <div className="text-center py-8">
            <Spin size="large" />
            <p className="mt-4 text-gray-600">
              Generating your text suggestion...
            </p>
          </div>
        )}

        {error && (
          <Alert
            message="Error"
            description={error}
            type="error"
            showIcon
            closable
          />
        )}

        {!loading && !error && suggestedText && (
          <>
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">
                {t("ORIGINAL_TEXT")}:
              </h4>
              <div className="p-3 bg-gray-50 rounded border text-sm text-gray-600 min-h-[60px]">
                {originalText || "No text entered yet"}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">
                {t("AI_SUGGESTION")}:
              </h4>
              <TextArea
                value={editedText}
                onChange={(e) => setEditedText(e.target.value)}
                rows={6}
                placeholder="Edit the AI suggestion as needed..."
                className="resize-none"
              />
            </div>

            <div className="flex justify-end space-x-2 pt-4 border-t">
              <Space>
                <Button onClick={handleDiscard}>{t("DISCARD")}</Button>
                <Button onClick={handleEdit} type="default">
                  {t("USE_EDITED")}
                </Button>
                <Button onClick={handleAccept} type="primary">
                  {t("ACCEPT_SUGGESTION")}
                </Button>
              </Space>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
}
