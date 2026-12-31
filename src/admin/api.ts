import { getApiBaseUrl } from '../services/api';
import type {
  AdminApplication,
  AdminArticle,
  AdminCategory,
  AdminCertification,
  AdminEvent,
  AdminFaq,
  AdminLead,
  AdminMedia,
  AdminOffice,
  AdminProduct,
  AdminProductSpec,
  AdminRedirect,
  AdminRepresentative,
  AdminSeo,
  AdminSiteSettings,
  AdminStaff,
  AdminStats,
  AdminTranslationItem,
  AdminUser,
  AuthUser,
  RedirectImportResult,
  SystemHealthData,
  TranslationCompletenessRow,
} from './types';

export class AdminApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const base = getApiBaseUrl();
  const isFormData = init.body instanceof FormData;
  const headers: HeadersInit = isFormData
    ? { ...(init.headers || {}) }
    : { 'Content-Type': 'application/json', ...(init.headers || {}) };

  const res = await fetch(`${base}${path}`, {
    ...init,
    credentials: 'include',
    headers,
  });

  if (res.status === 204) return undefined as T;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new AdminApiError(
      (data && (data.detail || data.message)) || `خطا در ارتباط با سرور (${res.status})`,
      res.status
    );
  }
  return data as T;
}

export const adminApi = {
  // Auth
  me: () => request<AuthUser>('/api/auth/me'),
  login: (username: string, password: string) =>
    request<AuthUser>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),
  logout: () => request<{ detail: string }>('/api/auth/logout', { method: 'POST' }),

  // Dashboard
  stats: () => request<AdminStats>('/api/admin/stats'),

  // Categories
  listCategories: () => request<AdminCategory[]>('/api/admin/categories'),
  createCategory: (payload: Partial<AdminCategory>) =>
    request<AdminCategory>('/api/admin/categories', { method: 'POST', body: JSON.stringify(payload) }),
  updateCategory: (id: number, payload: Partial<AdminCategory>) =>
    request<AdminCategory>(`/api/admin/categories/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  deleteCategory: (id: number) =>
    request<{ detail: string }>(`/api/admin/categories/${id}`, { method: 'DELETE' }),

  // Products & Specs
  listProducts: (params: { q?: string; category?: string; status?: string; is_used?: string; is_spare_part?: string; featured?: string; limit?: number; offset?: number } = {}) => {
    const sp = new URLSearchParams();
    if (params.q) sp.set('q', params.q);
    if (params.category && params.category !== 'all') sp.set('category', params.category);
    if (params.status && params.status !== 'all') sp.set('status', params.status);
    if (params.is_used === 'true' || params.is_used === 'false') sp.set('is_used', params.is_used);
    if (params.is_spare_part === 'true' || params.is_spare_part === 'false') sp.set('is_spare_part', params.is_spare_part);
    if (params.featured === 'true' || params.featured === 'false') sp.set('featured', params.featured);
    if (params.limit) sp.set('limit', String(params.limit));
    if (params.offset !== undefined) sp.set('offset', String(params.offset));
    return request<{ items: AdminProduct[]; total: number }>(`/api/admin/products?${sp.toString()}`);
  },
  getProduct: (id: number) => request<AdminProduct>(`/api/admin/products/${id}`),
  createProduct: (payload: Partial<AdminProduct>) =>
    request<AdminProduct>('/api/admin/products', { method: 'POST', body: JSON.stringify(payload) }),
  updateProduct: (id: number, payload: Partial<AdminProduct>) =>
    request<AdminProduct>(`/api/admin/products/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  deleteProduct: (id: number) =>
    request<{ detail: string }>(`/api/admin/products/${id}`, { method: 'DELETE' }),
  replaceProductSpecs: (id: number, specs: AdminProductSpec[]) =>
    request<AdminProductSpec[]>(`/api/admin/products/${id}/specs`, {
      method: 'PUT',
      body: JSON.stringify(specs),
    }),

  // Certifications
  listCertifications: () => request<AdminCertification[]>('/api/admin/certifications'),
  createCertification: (payload: Partial<AdminCertification>) =>
    request<AdminCertification>('/api/admin/certifications', { method: 'POST', body: JSON.stringify(payload) }),
  updateCertification: (id: number, payload: Partial<AdminCertification>) =>
    request<AdminCertification>(`/api/admin/certifications/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  deleteCertification: (id: number) =>
    request<{ detail: string }>(`/api/admin/certifications/${id}`, { method: 'DELETE' }),

  // Articles
  listArticles: (params: { q?: string; status?: string; limit?: number; offset?: number } = {}) => {
    const sp = new URLSearchParams();
    if (params.q) sp.set('q', params.q);
    if (params.status && params.status !== 'all') sp.set('status', params.status);
    if (params.limit) sp.set('limit', String(params.limit));
    if (params.offset !== undefined) sp.set('offset', String(params.offset));
    return request<{ items: AdminArticle[]; total: number }>(`/api/admin/articles?${sp.toString()}`);
  },
  getArticle: (id: number) => request<AdminArticle>(`/api/admin/articles/${id}`),
  createArticle: (payload: Partial<AdminArticle>) =>
    request<AdminArticle>('/api/admin/articles', { method: 'POST', body: JSON.stringify(payload) }),
  updateArticle: (id: number, payload: Partial<AdminArticle>) =>
    request<AdminArticle>(`/api/admin/articles/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  deleteArticle: (id: number) =>
    request<{ detail: string }>(`/api/admin/articles/${id}`, { method: 'DELETE' }),

  // Events
  listEvents: (q?: string, status?: string) => {
    const sp = new URLSearchParams();
    if (q) sp.set('q', q);
    if (status && status !== 'all') sp.set('status', status);
    return request<AdminEvent[]>(`/api/admin/events?${sp.toString()}`);
  },
  createEvent: (payload: Partial<AdminEvent>) =>
    request<AdminEvent>('/api/admin/events', { method: 'POST', body: JSON.stringify(payload) }),
  updateEvent: (id: number, payload: Partial<AdminEvent>) =>
    request<AdminEvent>(`/api/admin/events/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  deleteEvent: (id: number) =>
    request<{ detail: string }>(`/api/admin/events/${id}`, { method: 'DELETE' }),

  // FAQs
  listFaqs: () => request<AdminFaq[]>('/api/admin/faqs'),
  createFaq: (payload: Partial<AdminFaq>) =>
    request<AdminFaq>('/api/admin/faqs', { method: 'POST', body: JSON.stringify(payload) }),
  updateFaq: (id: number, payload: Partial<AdminFaq>) =>
    request<AdminFaq>(`/api/admin/faqs/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  deleteFaq: (id: number) =>
    request<{ detail: string }>(`/api/admin/faqs/${id}`, { method: 'DELETE' }),

  // Offices
  listOffices: () => request<AdminOffice[]>('/api/admin/offices'),
  createOffice: (payload: Partial<AdminOffice>) =>
    request<AdminOffice>('/api/admin/offices', { method: 'POST', body: JSON.stringify(payload) }),
  updateOffice: (id: number, payload: Partial<AdminOffice>) =>
    request<AdminOffice>(`/api/admin/offices/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  deleteOffice: (id: number) =>
    request<{ detail: string }>(`/api/admin/offices/${id}`, { method: 'DELETE' }),

  // Staff
  listStaff: (department?: string) => {
    const sp = new URLSearchParams();
    if (department && department !== 'all') sp.set('department', department);
    return request<AdminStaff[]>(`/api/admin/staff?${sp.toString()}`);
  },
  createStaff: (payload: Partial<AdminStaff>) =>
    request<AdminStaff>('/api/admin/staff', { method: 'POST', body: JSON.stringify(payload) }),
  updateStaff: (id: number, payload: Partial<AdminStaff>) =>
    request<AdminStaff>(`/api/admin/staff/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  deleteStaff: (id: number) =>
    request<{ detail: string }>(`/api/admin/staff/${id}`, { method: 'DELETE' }),

  // Representatives
  listReps: (q?: string) => {
    const sp = new URLSearchParams();
    if (q) sp.set('q', q);
    return request<AdminRepresentative[]>(`/api/admin/representatives?${sp.toString()}`);
  },
  createRep: (payload: Partial<AdminRepresentative>) =>
    request<AdminRepresentative>('/api/admin/representatives', { method: 'POST', body: JSON.stringify(payload) }),
  updateRep: (id: number, payload: Partial<AdminRepresentative>) =>
    request<AdminRepresentative>(`/api/admin/representatives/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  deleteRep: (id: number) =>
    request<{ detail: string }>(`/api/admin/representatives/${id}`, { method: 'DELETE' }),

  // Translations
  listTranslations: (locale: string, q?: string) => {
    const sp = new URLSearchParams();
    if (q) sp.set('q', q);
    return request<AdminTranslationItem[]>(`/api/admin/translations/${locale}?${sp.toString()}`);
  },
  upsertTranslations: (locale: string, items: { key: string; value: string }[]) =>
    request<AdminTranslationItem[]>(`/api/admin/translations/${locale}`, {
      method: 'PATCH',
      body: JSON.stringify({ items }),
    }),
  deleteTranslation: (id: number) =>
    request<{ detail: string }>(`/api/admin/translations/item/${id}`, { method: 'DELETE' }),

  // SEO
  listSeo: () => request<AdminSeo[]>('/api/admin/seo'),
  upsertSeo: (payload: Partial<AdminSeo>) =>
    request<AdminSeo>('/api/admin/seo', { method: 'PUT', body: JSON.stringify(payload) }),
  deleteSeo: (id: number) =>
    request<{ detail: string }>(`/api/admin/seo/${id}`, { method: 'DELETE' }),

  // Media
  listMedia: () => request<AdminMedia[]>('/api/admin/media'),
  uploadMedia: (formData: FormData) =>
    request<AdminMedia>('/api/admin/media', { method: 'POST', body: formData }),
  updateMedia: (id: number, payload: { title?: string; alt_text?: Record<string, string> }) =>
    request<AdminMedia>(`/api/admin/media/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  deleteMedia: (id: number) =>
    request<{ detail: string }>(`/api/admin/media/${id}`, { method: 'DELETE' }),

  // Leads
  listLeads: (params: { status?: string; locale?: string; department?: string; q?: string } = {}) => {
    const sp = new URLSearchParams();
    if (params.status && params.status !== 'all') sp.set('status', params.status);
    if (params.locale && params.locale !== 'all') sp.set('locale', params.locale);
    if (params.department && params.department !== 'all') sp.set('department', params.department);
    if (params.q) sp.set('q', params.q);
    return request<AdminLead[]>(`/api/admin/leads?${sp.toString()}`);
  },
  updateLead: (id: number, payload: { status?: string; department?: string; assigned_to?: string; internal_notes?: string }) =>
    request<AdminLead>(`/api/admin/leads/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  exportLeadsUrl: (status?: string) => {
    const base = getApiBaseUrl();
    const sp = new URLSearchParams();
    if (status && status !== 'all') sp.set('status', status);
    return `${base}/api/admin/leads/export?${sp.toString()}`;
  },

  // Applications
  listApplications: (params: { status?: string; role_category?: string; q?: string } = {}) => {
    const sp = new URLSearchParams();
    if (params.status && params.status !== 'all') sp.set('status', params.status);
    if (params.role_category && params.role_category !== 'all') sp.set('role_category', params.role_category);
    if (params.q) sp.set('q', params.q);
    return request<AdminApplication[]>(`/api/admin/applications?${sp.toString()}`);
  },
  updateApplication: (id: number, payload: { status?: string; internal_notes?: string }) =>
    request<AdminApplication>(`/api/admin/applications/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  applicationCvUrl: (id: number) => `${getApiBaseUrl()}/api/admin/applications/${id}/cv`,

  // Users & Roles
  listUsers: () => request<AdminUser[]>('/api/admin/users'),
  listRoles: () => request<string[]>('/api/admin/roles'),
  createUser: (payload: Record<string, unknown>) =>
    request<AdminUser>('/api/admin/users', { method: 'POST', body: JSON.stringify(payload) }),
  updateUser: (id: number, payload: Record<string, unknown>) =>
    request<AdminUser>(`/api/admin/users/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  deleteUser: (id: number) =>
    request<{ detail: string }>(`/api/admin/users/${id}`, { method: 'DELETE' }),

  // Redirects
  listRedirects: (q?: string) => {
    const sp = new URLSearchParams();
    if (q) sp.set('q', q);
    return request<AdminRedirect[]>(`/api/admin/redirects?${sp.toString()}`);
  },
  createRedirect: (payload: Partial<AdminRedirect>) =>
    request<AdminRedirect>('/api/admin/redirects', { method: 'POST', body: JSON.stringify(payload) }),
  updateRedirect: (id: number, payload: Partial<AdminRedirect>) =>
    request<AdminRedirect>(`/api/admin/redirects/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  deleteRedirect: (id: number) =>
    request<{ detail: string }>(`/api/admin/redirects/${id}`, { method: 'DELETE' }),
  importRedirectsCsv: (formData: FormData) =>
    request<RedirectImportResult>('/api/admin/redirects/import', { method: 'POST', body: formData }),
  exportRedirectsUrl: () => `${getApiBaseUrl()}/api/admin/redirects/export`,
  exportRedirectsNginxUrl: () => `${getApiBaseUrl()}/api/admin/redirects/export-nginx`,

  // Site Settings
  getSettings: () => request<AdminSiteSettings>('/api/admin/settings'),
  updateSettings: (payload: AdminSiteSettings) =>
    request<AdminSiteSettings>('/api/admin/settings', { method: 'PUT', body: JSON.stringify(payload) }),

  // Translation Completeness Report
  translationReport: () => request<TranslationCompletenessRow[]>('/api/admin/translations-report'),

  // System Health & Audit Log
  systemHealth: () => request<SystemHealthData>('/api/admin/system'),
};
