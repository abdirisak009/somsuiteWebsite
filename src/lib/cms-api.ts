import { safeJsonParse } from "@/lib/safe-json";
import { getBackendUrl } from "@/lib/site-content";

/**
 * Dashboard data layer: a typed REST client for the Django backend (`backend/`).
 *
 * Everything shown in /dashboard is read from and written to the database.
 * There is no offline/demo store — without NEXT_PUBLIC_CMS_API_URL every call
 * fails with a 503 CmsApiError and the dashboard explains what is missing.
 */

const CMS_TOKEN_KEY = "somsuite_cms_token";
const CMS_USER_KEY = "somsuite_cms_user";

export type CmsAuthUser = {
  id: string;
  email: string;
  name: string;
  role: string;
};

export type CmsLoginResponse = { token: string; user: CmsAuthUser };

export class CmsApiError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
    this.name = "CmsApiError";
  }
}

/** False when the site was built without a backend URL. */
export function isCmsConfigured(): boolean {
  return getBackendUrl() !== null;
}

export function getCmsToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(CMS_TOKEN_KEY);
}

export function getCmsUser(): CmsAuthUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(CMS_USER_KEY);
    const user = safeJsonParse<CmsAuthUser>(raw);
    if (raw?.trim() && !user) {
      localStorage.removeItem(CMS_USER_KEY);
    }
    return user;
  } catch {
    return null;
  }
}

export function setCmsSession(token: string, user: CmsAuthUser) {
  if (typeof window === "undefined") return;
  localStorage.setItem(CMS_TOKEN_KEY, token);
  localStorage.setItem(CMS_USER_KEY, JSON.stringify(user));
}

export function clearCmsSession() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(CMS_TOKEN_KEY);
  localStorage.removeItem(CMS_USER_KEY);
}

type BackendInit = RequestInit & {
  /** Public endpoint: send no token, and never treat a 401 as an expired session. */
  skipAuth?: boolean;
};

/** Token missing, expired or revoked: forget it and go back to the sign-in page. */
function handleExpiredSession() {
  if (typeof window === "undefined") return;
  clearCmsSession();
  if (!window.location.pathname.startsWith("/dashboard/login")) {
    window.location.replace("/dashboard/login");
  }
}

/** Fetch from the backend; throws CmsApiError with its `{error}` message on failure. */
async function backendFetch(path: string, init: BackendInit = {}): Promise<Response> {
  const { skipAuth, ...rest } = init;
  const base = getBackendUrl();
  if (!base) {
    throw new CmsApiError(503, "The backend is not configured (NEXT_PUBLIC_CMS_API_URL).");
  }
  const headers = new Headers(rest.headers);
  const token = skipAuth ? null : getCmsToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (rest.body && !(rest.body instanceof FormData)) headers.set("Content-Type", "application/json");
  let res: Response;
  try {
    res = await fetch(`${base}${path}`, { ...rest, headers });
  } catch {
    throw new CmsApiError(0, "Cannot reach the server. Check that the backend is running.");
  }
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { error?: unknown } | null;
    const expired = res.status === 401 && !skipAuth;
    if (expired) handleExpiredSession();
    throw new CmsApiError(
      res.status,
      expired
        ? "Session expired — please sign in again."
        : typeof body?.error === "string"
          ? body.error
          : `Request failed (${res.status})`
    );
  }
  return res;
}

async function backendRequest<T>(path: string, init?: BackendInit): Promise<T> {
  const res = await backendFetch(path, init);
  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

export function cmsLogin(email: string, password: string): Promise<CmsLoginResponse> {
  return backendRequest<CmsLoginResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
    skipAuth: true,
  });
}

export function cmsGetMe(): Promise<CmsAuthUser> {
  return backendRequest<CmsAuthUser>("/auth/me");
}

export type UploadResult = {
  key: string;
  /** Path on this website, proxied to the backend (see `rewrites` in next.config.ts). */
  url: string;
  contentType: string;
};

export function cmsUploadFile(file: File): Promise<UploadResult> {
  const form = new FormData();
  form.append("file", file);
  return backendRequest<UploadResult>("/uploads", { method: "POST", body: form });
}

export type Category = {
  id: string;
  name: string;
  projects?: Project[];
};

export type ProjectUpsertBody = {
  name: string;
  description?: string;
  coverImage?: string;
  /** Legacy alias for coverImage */
  image?: string;
  galleryImages?: string[];
  tags?: string[];
  categoryId?: string | null;
  projectLink?: string;
  badge?: string;
  iconUrl?: string;
  displayType?: string;
} & Partial<ProjectPortfolioFields>;

/** Portfolio details shown on the public project page. */
export type ProjectPortfolioFields = {
  clientName: string;
  year: string;
  location: string;
  /** Long description (paragraphs separated by blank lines). */
  body: string;
  highlights: string[];
  /** Any extra facts: label/value pairs. */
  details: { label: string; value: string }[];
  /** Hex colour used for the card accent, e.g. #78d655. */
  accentColor: string;
  /** Shown in the home page "Our projects" section. */
  featured: boolean;
  /** Hidden from the website when false. */
  published: boolean;
  sortOrder: number;
};

export type Project = {
  id: string;
  name: string;
  description: string;
  /** Card hero image URL (maps to legacy column `image` in API). */
  coverImage: string;
  /** Legacy responses may only include `image`; prefer `coverImage` when present. */
  image?: string;
  /** Extra image URLs for detail / gallery (not shown on portfolio card). */
  galleryImages: string[];
  tags: string[];
  categoryId: string | null;
  category?: Category | null;
  /** Primary action URL (Visit site). */
  projectLink: string;
  /** Top-right pill on card (e.g. ERP System). Falls back to category if empty. */
  badge: string;
  /** Small circular icon image URL; optional. */
  iconUrl: string;
  /** Footer label (e.g. Website, ERP System). */
  displayType: string;
  createdAt?: string;
  updatedAt?: string;
  requests?: RequestItem[];
} & Partial<ProjectPortfolioFields>;

export type RequestItem = {
  id: string;
  name: string;
  service: string;
  description: string;
  projectId: string;
  project?: Project;
  email?: string;
  phone?: string;
  company?: string;
  createdAt?: string;
  updatedAt?: string;
};

/** Public POST /public/requests (no auth). Omit projectId only if server sets CMS_GENERAL_INQUIRIES_PROJECT_ID. */
export type PublicRequestBody = {
  name: string;
  service: string;
  description?: string;
  projectId?: string;
  email?: string;
  phone?: string;
  company?: string;
};

export type Employee = {
  id: string;
  employeeCode: string;
  fullName: string;
  email?: string;
  phone?: string;
  jobTitle?: string;
  department?: string;
  streetAddress?: string;
  city?: string;
  country?: string;
  hireDate?: string | null;
  nationalId?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  notes?: string;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type EmployeeInput = Omit<Employee, "id" | "createdAt" | "updatedAt"> & {
  id?: string;
};

export type Customer = {
  id: string;
  customerCode: string;
  companyName?: string;
  legalName?: string;
  contactName?: string;
  email?: string;
  phone?: string;
  alternatePhone?: string;
  website?: string;
  taxId?: string;
  customerType?: string;
  industry?: string;
  billingStreet?: string;
  billingCity?: string;
  billingStateProvince?: string;
  billingPostalCode?: string;
  billingCountry?: string;
  shippingStreet?: string;
  shippingCity?: string;
  shippingStateProvince?: string;
  shippingPostalCode?: string;
  shippingCountry?: string;
  notes?: string;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type CustomerInput = Omit<Customer, "id" | "createdAt" | "updatedAt">;

export type OfferedService = {
  id: string;
  serviceCode: string;
  name: string;
  tagline?: string;
  description: string;
  deliverables?: string;
  prerequisites?: string;
  processNotes?: string;
  typicalDuration?: string;
  startingPrice?: number | null;
  currency?: string;
  iconUrl?: string;
  heroImageUrl?: string;
  tags?: string[];
  status?: string;
  sortOrder?: number;
  internalNotes?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type OfferedServiceInput = Omit<
  OfferedService,
  "id" | "createdAt" | "updatedAt"
>;

export type DigitalContract = {
  id: string;
  employeeId?: string | null;
  employee?: Employee;
  customerId?: string | null;
  customer?: Customer;
  offeredServiceId?: string | null;
  offeredService?: OfferedService;
  contractKind?: string;
  shareToken?: string;
  title: string;
  partyName?: string;
  partyEmail?: string;
  content: string;
  status?: string;
  ceoName?: string;
  ceoSignature?: string;
  partySignature?: string;
  signedAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
};

export type DigitalContractInput = {
  employeeId?: string | null;
  customerId?: string | null;
  offeredServiceId?: string | null;
  contractKind: string;
  title: string;
  partyName?: string;
  partyEmail?: string;
  content: string;
  status?: string;
  ceoName?: string;
  ceoSignature?: string;
  signedAt?: string | null;
};

/** Public contract payload for the signing page (no internal IDs). */
export type PublicContractView = {
  title: string;
  content: string;
  partyName?: string;
  partyEmail?: string;
  contractKind: string;
  status: string;
  ceoName?: string;
  alreadySigned: boolean;
  signedAt?: string;
  employeeName?: string;
};

export type SalaryRecord = {
  id: string;
  employeeId: string;
  employee?: Employee;
  amount: number;
  currency?: string;
  period: string;
  paid?: boolean;
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type SalaryInput = {
  employeeId: string;
  amount: number;
  currency?: string;
  period: string;
  paid?: boolean;
  notes?: string;
};

export type QuotationLine = {
  id?: string;
  quotationId?: string;
  description: string;
  quantity: number;
  unitPrice: number;
  sortOrder?: number;
};

export type Quotation = {
  id: string;
  quoteNumber: string;
  customerName: string;
  customerEmail?: string;
  customerCompany?: string;
  customerAddress?: string;
  taxPercent: number;
  validUntil?: string | null;
  status?: string;
  notes?: string;
  lines?: QuotationLine[];
  createdAt?: string;
  updatedAt?: string;
};

export type QuotationLineInput = {
  description: string;
  quantity: number;
  unitPrice: number;
};

export type QuotationUpsertBody = {
  customerName: string;
  customerEmail?: string;
  customerCompany?: string;
  customerAddress?: string;
  taxPercent?: number;
  validUntil?: string | null;
  status?: string;
  notes?: string;
  lines: QuotationLineInput[];
};

// ---------------------------------------------------------------------------
// Website content (public pages) — always stored on the backend.
// ---------------------------------------------------------------------------
export type SiteContentRecord = {
  key: string;
  data: Record<string, unknown>;
  updatedAt: string | null;
};

export function cmsGetSiteContent(key: string): Promise<SiteContentRecord> {
  return backendRequest<SiteContentRecord>(`/site-content/${encodeURIComponent(key)}`);
}

export async function cmsSaveSiteContent(
  key: string,
  data: Record<string, unknown>
): Promise<SiteContentRecord> {
  const saved = await backendRequest<SiteContentRecord>(
    `/site-content/${encodeURIComponent(key)}`,
    { method: "PUT", body: JSON.stringify({ data }) }
  );
  await refreshPublicSiteContent();
  return saved;
}

export async function cmsResetSiteContent(key: string): Promise<void> {
  await backendRequest<void>(`/site-content/${encodeURIComponent(key)}`, { method: "DELETE" });
  await refreshPublicSiteContent();
}

/** Ask Next.js to drop its cached copy so visitors see the edit right away. */
async function refreshPublicSiteContent() {
  const token = getCmsToken();
  await fetch("/api/site-content/revalidate", {
    method: "POST",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  }).catch(() => undefined);
}

// ---------------------------------------------------------------------------
// Dashboard API
// ---------------------------------------------------------------------------
const post = <T>(path: string, body: unknown) =>
  backendRequest<T>(path, { method: "POST", body: JSON.stringify(body) });
const put = <T>(path: string, body: unknown) =>
  backendRequest<T>(path, { method: "PUT", body: JSON.stringify(body) });
const del = (path: string) => backendRequest<void>(path, { method: "DELETE" });
const query = (name: string, value?: string) =>
  value ? `?${name}=${encodeURIComponent(value)}` : "";

/** Categories and projects appear on the public site, so refresh it after each edit. */
async function thenRefreshSite<T>(request: Promise<T>): Promise<T> {
  const result = await request;
  await refreshPublicSiteContent();
  return result;
}

export type RequestInput = {
  name: string;
  service: string;
  description?: string;
  projectId: string;
  email?: string;
  phone?: string;
  company?: string;
};

export const cmsApi = {
  listCategories: () => backendRequest<Category[]>("/categories"),
  createCategory: (body: { name: string }) => thenRefreshSite(post<Category>("/categories", body)),
  updateCategory: (id: string, body: { name: string }) =>
    thenRefreshSite(put<Category>(`/categories/${id}`, body)),
  deleteCategory: (id: string) => thenRefreshSite(del(`/categories/${id}`)),

  listProjects: (categoryId?: string) =>
    backendRequest<Project[]>(`/projects${query("categoryId", categoryId)}`),
  createProject: (body: ProjectUpsertBody) => thenRefreshSite(post<Project>("/projects", body)),
  updateProject: (id: string, body: ProjectUpsertBody) =>
    thenRefreshSite(
      backendRequest<Project>(`/projects/${id}`, { method: "PATCH", body: JSON.stringify(body) })
    ),
  deleteProject: (id: string) => thenRefreshSite(del(`/projects/${id}`)),

  listRequests: (projectId?: string) =>
    backendRequest<RequestItem[]>(`/requests${query("projectId", projectId)}`),
  createRequest: (body: RequestInput) => post<RequestItem>("/requests", body),
  updateRequest: (id: string, body: RequestInput) => put<RequestItem>(`/requests/${id}`, body),
  deleteRequest: (id: string) => del(`/requests/${id}`),

  listEmployees: () => backendRequest<Employee[]>("/employees"),
  getEmployee: (id: string) => backendRequest<Employee>(`/employees/${id}`),
  createEmployee: (body: EmployeeInput) => post<Employee>("/employees", body),
  updateEmployee: (id: string, body: EmployeeInput) =>
    put<Employee>(`/employees/${id}`, body),
  deleteEmployee: (id: string) => del(`/employees/${id}`),

  listCustomers: () => backendRequest<Customer[]>("/customers"),
  getCustomer: (id: string) => backendRequest<Customer>(`/customers/${id}`),
  createCustomer: (body: CustomerInput) => post<Customer>("/customers", body),
  updateCustomer: (id: string, body: CustomerInput) =>
    put<Customer>(`/customers/${id}`, body),
  deleteCustomer: (id: string) => del(`/customers/${id}`),

  listOfferedServices: () => backendRequest<OfferedService[]>("/offered-services"),
  getOfferedService: (id: string) => backendRequest<OfferedService>(`/offered-services/${id}`),
  createOfferedService: (body: OfferedServiceInput) => post<OfferedService>("/offered-services", body),
  updateOfferedService: (id: string, body: OfferedServiceInput) =>
    put<OfferedService>(`/offered-services/${id}`, body),
  deleteOfferedService: (id: string) => del(`/offered-services/${id}`),

  listDigitalContracts: () => backendRequest<DigitalContract[]>("/digital-contracts"),
  getDigitalContract: (id: string) => backendRequest<DigitalContract>(`/digital-contracts/${id}`),
  createDigitalContract: (body: DigitalContractInput) => post<DigitalContract>("/digital-contracts", body),
  updateDigitalContract: (id: string, body: DigitalContractInput) =>
    put<DigitalContract>(`/digital-contracts/${id}`, body),
  deleteDigitalContract: (id: string) => del(`/digital-contracts/${id}`),

  listSalaries: (employeeId?: string) =>
    backendRequest<SalaryRecord[]>(`/salaries${query("employeeId", employeeId)}`),
  getSalary: (id: string) => backendRequest<SalaryRecord>(`/salaries/${id}`),
  createSalary: (body: SalaryInput) => post<SalaryRecord>("/salaries", body),
  updateSalary: (id: string, body: SalaryInput) =>
    put<SalaryRecord>(`/salaries/${id}`, body),
  deleteSalary: (id: string) => del(`/salaries/${id}`),

  listQuotations: () => backendRequest<Quotation[]>("/quotations"),
  getQuotation: (id: string) => backendRequest<Quotation>(`/quotations/${id}`),
  createQuotation: (body: QuotationUpsertBody) => post<Quotation>("/quotations", body),
  updateQuotation: (id: string, body: QuotationUpsertBody) =>
    put<Quotation>(`/quotations/${id}`, body),
  deleteQuotation: (id: string) => del(`/quotations/${id}`),

  // Public website — no sign-in
  listPublicProjects: (categoryId?: string) =>
    backendRequest<Project[]>(`/public/projects${query("categoryId", categoryId)}`, {
      skipAuth: true,
    }),
  listPublicCategories: () =>
    backendRequest<Category[]>("/public/categories", { skipAuth: true }),
  createPublicRequest: (body: PublicRequestBody) =>
    backendRequest<RequestItem>("/public/requests", {
      method: "POST",
      body: JSON.stringify(body),
      skipAuth: true,
    }),
  getPublicContract: (token: string) =>
    backendRequest<PublicContractView>(`/public/contracts/${encodeURIComponent(token)}`, {
      skipAuth: true,
    }),
  signPublicContract: (token: string, signature: string) =>
    backendRequest<{ ok: boolean; status?: string }>(
      `/public/contracts/${encodeURIComponent(token)}/sign`,
      { method: "POST", body: JSON.stringify({ signature }), skipAuth: true }
    ),
};

/** Download quotation PDF (branded); caller should revoke the object URL after use. */
export async function fetchQuotationPdfBlob(id: string): Promise<Blob> {
  return (await backendFetch(`/quotations/${encodeURIComponent(id)}/pdf`)).blob();
}

/** Download digital contract PDF (branded); caller should revoke the object URL after use. */
export async function fetchDigitalContractPdfBlob(id: string): Promise<Blob> {
  return (await backendFetch(`/digital-contracts/${encodeURIComponent(id)}/pdf`)).blob();
}
