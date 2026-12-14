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
