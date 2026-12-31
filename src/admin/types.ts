export type AdminLocale = 'fa' | 'en' | 'ar' | 'tr' | 'ru' | 'ku';

export const ADMIN_LOCALES: { code: AdminLocale; label: string; dir: 'rtl' | 'ltr' }[] = [
  { code: 'fa', label: 'فارسی', dir: 'rtl' },
  { code: 'en', label: 'English', dir: 'ltr' },
  { code: 'ar', label: 'العربية', dir: 'rtl' },
  { code: 'tr', label: 'Türkçe', dir: 'ltr' },
  { code: 'ru', label: 'Русский', dir: 'ltr' },
  { code: 'ku', label: 'کوردی', dir: 'rtl' },
];

export type LocalizedText = Partial<Record<AdminLocale, string>>;
export type LocalizedList = Partial<Record<AdminLocale, string[]>>;

export interface AuthUser {
  id: number;
  username: string;
  email: string;
  is_superuser: boolean;
  roles: string[];
}

export interface AdminStats {
  role_scope: string[];
  counts: Record<string, number>;
  leads_by_status: Record<string, number>;
  applications_by_status: Record<string, number>;
  recent_leads: {
    id: number;
    reference_code: string;
    full_name: string;
    phone_normalized: string;
    machine_type: string;
    status: string;
    created_at: string;
  }[];
  recent_applications: {
    id: number;
    reference_code: string;
    full_name: string;
    role_category: string;
    status: string;
    created_at: string;
  }[];
  recent_products: {
    id: number;
    slug: string;
    name_fa: string;
    status: string;
    updated_at: string;
  }[];
  recent_articles: {
    id: number;
    slug: string;
    title_fa: string;
    status: string;
    published_at: string;
  }[];
}

export interface AdminCategory {
  id: number;
  slug: string;
  sort_order: number;
  image_url: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  product_count: number;
  updated_at: string;
}

export interface AdminProductSpec {
  id?: number;
  sort_order: number;
  unit: string;
  label: LocalizedText;
  value: LocalizedText;
}

export interface AdminProduct {
  id: number;
  slug: string;
  category_id: number;
  category_slug: string;
  category_title_fa: string;
  featured: boolean;
  is_used: boolean;
  is_spare_part: boolean;
  status: 'draft' | 'published';
  sort_order: number;
  image_url: string;
  gallery_urls: string[];
  related_slugs: string[];
  name: LocalizedText;
  tagline: LocalizedText;
  short_description: LocalizedText;
  full_description: LocalizedText;
  highlights: LocalizedList;
  seo_title: LocalizedText;
  seo_description: LocalizedText;
  specs_count: number;
  specs: AdminProductSpec[];
  updated_at: string;
}

export interface AdminCertification {
  id: number;
  slug: string;
  code: string;
  sort_order: number;
  scan_image_url: string;
  year: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  updated_at: string;
}

export interface AdminArticle {
  id: number;
  slug: string;
  published_at: string;
  date_fa: string;
  read_time_min: number;
  image_url: string;
  status: 'draft' | 'published';
  category: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  paragraphs: LocalizedList;
  seo_title: LocalizedText;
  seo_description: LocalizedText;
  updated_at: string;
}

export interface AdminEvent {
  id: number;
  slug: string;
  event_year: string;
  event_date: string | null;
  image_url: string;
  status: 'draft' | 'published';
  sort_order: number;
  title: LocalizedText;
  summary: LocalizedText;
  body: LocalizedText;
  updated_at: string;
}

export interface AdminFaq {
  id: number;
  category: string;
  sort_order: number;
  is_published: boolean;
  question: LocalizedText;
  answer: LocalizedText;
  updated_at: string;
}

export interface AdminOffice {
  id: number;
  slug: string;
  sort_order: number;
  phone: string;
  landline: string;
  postal_code: string;
  working_hours: LocalizedText;
  city: LocalizedText;
  role: LocalizedText;
  address: LocalizedText;
  extension: LocalizedText;
  updated_at: string;
}

export interface AdminStaff {
  id: number;
  department: 'sales' | 'after_sales';
  full_name: LocalizedText;
  phone: string;
  extension: string;
  sort_order: number;
  is_active: boolean;
  updated_at: string;
}

export interface AdminRepresentative {
  id: number;
  province_code: string;
  province_name: LocalizedText;
  agent_name: string;
  phone: string;
  address: LocalizedText;
  is_active: boolean;
  sort_order: number;
  updated_at: string;
}

export interface AdminTranslationItem {
  id: number;
  locale: string;
  key: string;
  value: string;
  updated_at: string;
}

export interface AdminSeo {
  id: number;
  route_path: string;
  seo_title: LocalizedText;
  seo_description: LocalizedText;
  canonical_override: string;
  noindex: boolean;
  updated_at: string;
}

export interface AdminMedia {
  id: number;
  title: string;
  url: string;
  alt_text: LocalizedText;
  mime_type: string;
  size_bytes: number;
  created_at: string;
}

export interface AdminLead {
  id: number;
  reference_code: string;
  full_name: string;
  phone_normalized: string;
  machine_type: string;
  description: string;
  locale: string;
  source_url: string;
  department: string;
  assigned_to: string;
  status: 'new' | 'contacted' | 'quoted' | 'closed';
  internal_notes: string;
  created_at: string;
  updated_at: string;
}

export interface AdminApplication {
  id: number;
  reference_code: string;
  full_name: string;
  phone_normalized: string;
  role_category: string;
  gender: string;
  marital_status: string;
  housing_status: string;
  military_exemption: string;
  experience_summary: string;
  status: 'new' | 'reviewed' | 'interview' | 'rejected';
  internal_notes: string;
  has_cv: boolean;
  cv_url: string;
  created_at: string;
  updated_at: string;
}

export interface AdminUser {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  is_active: boolean;
  is_superuser: boolean;
  is_staff: boolean;
  roles: string[];
  last_login: string | null;
  date_joined: string;
}

export interface AdminRedirect {
  id: number;
  source_path: string;
  target_url: string;
  status_code: 301 | 302 | 410;
  is_active: boolean;
  hit_count: number;
  note: string;
  updated_at: string;
}

export interface RedirectImportResult {
  created: number;
  updated: number;
  skipped: number;
  errors: string[];
}

export interface AdminSiteSettings {
  contact: Record<string, string>;
  social: Record<string, string>;
  stats: Record<string, string>;
  scripts: Record<string, string>;
  notifications: Record<string, string>;
  updated_at?: string | null;
}

export interface TranslationCompletenessRow {
  locale: string;
  products_done: number;
  products_total: number;
  categories_done: number;
  categories_total: number;
  articles_done: number;
  articles_total: number;
  events_done: number;
  events_total: number;
  missing_product_slugs: string[];
  missing_article_slugs: string[];
}

export interface AuditLogItem {
  id: number;
  username: string;
  action: string;
  model_name: string;
  object_id: string;
  summary: string;
  created_at: string;
}

export interface SystemHealthData {
  disk_total_bytes: number;
  disk_used_bytes: number;
  disk_free_bytes: number;
  disk_used_percent: number;
  media_bytes: number;
  private_media_bytes: number;
  db_bytes: number;
  redirect_count: number;
  audit_logs: AuditLogItem[];
}
