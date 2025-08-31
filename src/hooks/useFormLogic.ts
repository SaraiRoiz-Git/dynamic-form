import { useState, useEffect } from "react";
import { FormField } from "../formElements/types";

export const useFormLogic = (data: any[]) => {
  const [formData, setFormData] = useState<Record<string, string>>({});

  useEffect(() => {
    if (data && data.length > 0) {
      const initialData: Record<string, string> = {};
      data.forEach((section) => {
        if (section.fields && Array.isArray(section.fields)) {
          section.fields.forEach((field: FormField) => {
            if (field.label) {
              const fieldName = field.label.toLowerCase().replace(/\s+/g, "_");
              initialData[fieldName] = "";
            }
          });
        }
      });
      setFormData(initialData);
    }
  }, [data]);

  const handleInputChange = (fieldName: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [fieldName]: value,
    }));
  };

  const getFieldValue = (field: FormField) => {
    const fieldName = field.label.toLowerCase().replace(/\s+/g, "_");
    return formData[fieldName] || "";
  };

  const getFieldName = (field: FormField) => {
    return field.label.toLowerCase().replace(/\s+/g, "_");
  };

  return {
    formData,
    handleInputChange,
    getFieldValue,
    getFieldName,
  };
};
