export type FieldType =
  | 'text'
  | 'number'
  | 'select'
  | 'multi_select'
  | 'date'
  | 'checkbox'
  | 'email'
  | 'url'
  | 'rich_text'
  | 'title'
  | 'phone_number';

export interface FormField {
  id: string;
  notion_property: string;
  notion_type: string;
  label: string;
  type: FieldType;
  required: boolean;
  description: string;
  placeholder: string;
  options?: string[];
  order: number;
  visible: boolean;
}

export interface FormSettings {
  submit_text?: string;
  success_message?: string;
  brand_color?: string;
  show_branding?: boolean;
  redirect_url?: string;
}

export interface Form {
  id: string;
  user_id: string | null;
  anonymous_token: string | null;
  title: string;
  notion_database_id: string;
  notion_access_token: string | null;
  fields: FormField[];
  settings: FormSettings;
  is_active: boolean;
  submission_count: number;
  created_at: string;
  updated_at: string;
}

export interface NotionDatabase {
  id: string;
  title: string;
  icon: string | null;
  properties: NotionProperty[];
}

export interface NotionProperty {
  id: string;
  name: string;
  type: string;
  options?: { name: string; color: string }[];
}

export interface SubmissionData {
  [fieldId: string]: string | string[] | number | boolean;
}
