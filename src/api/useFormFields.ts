import { useState, useEffect } from "react";
import axios from "axios";

interface FormField {
  type: string;
  label: string;
  rules: any;
  options?: any[];
}

interface FormSection {
  title: string;
  fields: FormField[];
}

export const useFormFields = () => {
  const apiUrl =
    "https://private-705dcb-formgenerator1.apiary-mock.com/form_fields";
  const [data, setData] = useState<FormSection[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchFormFields = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await axios.get(apiUrl);
      setData(response.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFormFields();
  }, []);

  return {
    data,
    loading,
    error,
    refetch: fetchFormFields,
  };
};
