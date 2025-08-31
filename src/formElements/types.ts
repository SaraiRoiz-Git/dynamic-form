export interface FormFieldRule {
  value: any;
  error_message: string;
}

export interface FormFieldRules {
  required?: FormFieldRule;
  min?: FormFieldRule;
  max?: FormFieldRule;
  regex?: FormFieldRule;
}

export interface FormFieldOption {
  key: string;
  value: string;
}

export interface FormField {
  type: string;
  label: string;
  rules: FormFieldRules;
  options?: FormFieldOption[];
}

export interface FormSection {
  title: string;
  fields: FormField[];
}

export type FormFieldsResponse = FormSection[];
