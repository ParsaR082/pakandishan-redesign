export interface ConsultationPayload {
  full_name: string;
  phone: string;
  machine_type: string;
  description?: string;
  locale: string;
  source_url: string;
  website?: string;
}

export interface SubmissionResponse {
  id: number;
  reference_code: string;
  received_at: string;
}

export class ApiSubmissionError extends Error {
  status: number;
  fieldErrors: Record<string, string>;

  constructor(
    message: string,
    status: number,
    fieldErrors: Record<string, string> = {}
  ) {
    super(message);
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

export function getApiBaseUrl(): string {
  const raw = import.meta.env.VITE_API_BASE_URL as string | undefined;
  return raw ? raw.replace(/\/+$/, '') : '';
}

export function isBackendApiEnabled(): boolean {
  return (
    import.meta.env.VITE_API_ENABLED === 'true' ||
    Boolean(import.meta.env.VITE_API_BASE_URL)
  );
}

export async function submitConsultation(
  payload: ConsultationPayload
): Promise<SubmissionResponse> {
  const res = await fetch(`${getApiBaseUrl()}/api/consultations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiSubmissionError(
      body.detail || 'Submission failed.',
      res.status,
      body.errors || {}
    );
  }
  return body as SubmissionResponse;
}

export async function submitCareerApplication(
  formData: FormData
): Promise<SubmissionResponse> {
  const res = await fetch(`${getApiBaseUrl()}/api/careers`, {
    method: 'POST',
    body: formData,
  });

  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiSubmissionError(
      body.detail || 'Application submission failed.',
      res.status,
      body.errors || {}
    );
  }
  return body as SubmissionResponse;
}

/* ---------- Live Catalog & Content Read APIs ---------- */

export interface ApiCategory {
  slug: string;
  image_url: string;
  title: string;
  subtitle: string;
  description: string;
  product_count: number;
}

export interface ApiProductSpec {
  label: string;
  value: string;
  unit: string;
}

export interface ApiProductSummary {
  slug: string;
  category: string;
  featured: boolean;
  is_used: boolean;
  image_url: string;
  name: string;
  tagline: string;
  short_description: string;
}

export interface ApiProductDetail extends ApiProductSummary {
  full_description: string;
  highlights: string[];
  specs: ApiProductSpec[];
  gallery_urls: string[];
  related: ApiProductSummary[];
}

export interface ApiArticleSummary {
  slug: string;
  published_at: string;
  date_fa: string;
  read_time_min: number;
  image_url: string;
  category: string;
  title: string;
  excerpt: string;
}

export interface ApiArticleDetail extends ApiArticleSummary {
  paragraphs: string[];
  related: ApiArticleSummary[];
}

export interface ApiEvent {
  slug: string;
  event_year: string;
  image_url: string;
  title: string;
  summary: string;
}

export async function fetchCategories(locale: string): Promise<ApiCategory[]> {
  const res = await fetch(
    `${getApiBaseUrl()}/api/categories?locale=${encodeURIComponent(locale)}`
  );
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function fetchProducts(
  locale: string,
  params?: { category?: string; q?: string }
): Promise<{ items: ApiProductSummary[]; total: number }> {
  const sp = new URLSearchParams({ locale });
  if (params?.category && params.category !== 'all') sp.set('category', params.category);
  if (params?.q?.trim()) sp.set('q', params.q.trim());
  const res = await fetch(`${getApiBaseUrl()}/api/products?${sp.toString()}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function fetchProductDetail(
  slug: string,
  locale: string
): Promise<ApiProductDetail | null> {
  const res = await fetch(
    `${getApiBaseUrl()}/api/products/${encodeURIComponent(slug)}?locale=${encodeURIComponent(locale)}`
  );
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function fetchArticles(
  locale: string
): Promise<{ items: ApiArticleSummary[]; total: number }> {
  const res = await fetch(
    `${getApiBaseUrl()}/api/articles?locale=${encodeURIComponent(locale)}`
  );
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function fetchArticleDetail(
  slug: string,
  locale: string
): Promise<ApiArticleDetail | null> {
  const res = await fetch(
    `${getApiBaseUrl()}/api/articles/${encodeURIComponent(slug)}?locale=${encodeURIComponent(locale)}`
  );
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function fetchEvents(locale: string): Promise<ApiEvent[]> {
  const res = await fetch(
    `${getApiBaseUrl()}/api/events?locale=${encodeURIComponent(locale)}`
  );
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}
