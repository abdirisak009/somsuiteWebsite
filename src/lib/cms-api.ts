import { safeJsonParse } from "@/lib/safe-json";
import { getBackendUrl } from "@/lib/site-content";

/**
 * Frontend-only data layer for the Somsuite CMS dashboard.
 *
 * The Go backend has been removed. Every function in this module keeps the
 * original public API surface, but instead of calling a REST server it reads
 * and writes a local (in-memory + localStorage) store seeded with demo data.
 * This keeps the whole dashboard usable without any backend or database.
 */

const STORE_KEY = "somsuite_cms_store_v1";
const CMS_TOKEN_KEY = "somsuite_cms_token";
const CMS_USER_KEY = "somsuite_cms_user";

export type CmsAuthUser = {
  id: string;
  email: string;
  name: string;
  role: string;
};

export type CmsLoginResponse = { token: string; user: CmsAuthUser };

export const DEFAULT_CMS_USER: CmsAuthUser = {
  id: "demo-admin",
  email: "admin@somsuite.local",
  name: "Demo Admin",
  role: "admin",
};

export class CmsApiError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
    this.name = "CmsApiError";
  }
}

/** Resolved API origin — retained for compatibility; data now lives locally. */
export function getCmsApiBaseUrl(): string {
  return "local (static data)";
}

export function getCmsToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(CMS_TOKEN_KEY);
}

export function getCmsUser(): CmsAuthUser | null {
  if (typeof window === "undefined") return DEFAULT_CMS_USER;
  try {
    const raw = localStorage.getItem(CMS_USER_KEY);
    const user = safeJsonParse<CmsAuthUser>(raw);
    if (raw?.trim() && !user) {
      localStorage.removeItem(CMS_USER_KEY);
    }
    return user ?? DEFAULT_CMS_USER;
  } catch {
    return DEFAULT_CMS_USER;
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

/**
 * Call the Django backend (only when NEXT_PUBLIC_CMS_API_URL is set).
 * Throws CmsApiError with the backend's `{error}` message on failure.
 */
async function backendRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const base = getBackendUrl();
  if (!base) throw new CmsApiError(503, "Backend is not configured (NEXT_PUBLIC_CMS_API_URL).");
  const headers = new Headers(init.headers);
  const token = getCmsToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (init.body && !(init.body instanceof FormData)) headers.set("Content-Type", "application/json");
  let res: Response;
  try {
    res = await fetch(`${base}${path}`, { ...init, headers });
  } catch {
    throw new CmsApiError(0, "Cannot reach the backend server.");
  }
  if (res.status === 204) return undefined as T;
  const body = (await res.json().catch(() => null)) as { error?: unknown } | null;
  if (!res.ok) {
    const msg =
      typeof body?.error === "string"
        ? body.error
        : res.status === 401
          ? "Session expired — please sign in again."
          : `Request failed (${res.status})`;
    throw new CmsApiError(res.status, msg);
  }
  return body as T;
}

/** Sign-in is enforced whenever the dashboard is connected to the backend. */
export async function fetchCmsAuthStatus(): Promise<boolean> {
  return getBackendUrl() !== null;
}

export async function cmsLogin(
  email: string,
  password: string
): Promise<CmsLoginResponse> {
  if (getBackendUrl()) {
    return backendRequest<CmsLoginResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
  }
  const user: CmsAuthUser = {
    ...DEFAULT_CMS_USER,
    email: email.trim() || DEFAULT_CMS_USER.email,
    name: email.trim() ? email.trim().split("@")[0] : DEFAULT_CMS_USER.name,
  };
  return { token: "static-demo-token", user };
}

export async function cmsGetMe(): Promise<CmsAuthUser> {
  if (getBackendUrl()) return backendRequest<CmsAuthUser>("/auth/me");
  return getCmsUser() ?? DEFAULT_CMS_USER;
}

export type UploadResult = {
  key: string;
  /** Browser-loadable absolute URL (backend file URL, or a data URL in demo mode). */
  url: string;
  contentType: string;
};

/** Uploads to the backend when configured; otherwise inlines the file as a data URL. */
export async function cmsUploadFile(file: File): Promise<UploadResult> {
  const base = getBackendUrl();
  if (base) {
    const form = new FormData();
    form.append("file", file);
    const res = await backendRequest<UploadResult>("/uploads", { method: "POST", body: form });
    return { ...res, url: `${base}${res.url}` };
  }
  const url = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new CmsApiError(400, "Could not read file"));
    reader.readAsDataURL(file);
  });
  return {
    key: `local/${Date.now()}-${file.name}`,
    url,
    contentType: file.type || "application/octet-stream",
  };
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
  hireDate?: string;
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

/* ------------------------------------------------------------------ */
/* Local store                                                         */
/* ------------------------------------------------------------------ */

type Store = {
  categories: Category[];
  projects: Project[];
  requests: RequestItem[];
  employees: Employee[];
  customers: Customer[];
  offeredServices: OfferedService[];
  digitalContracts: DigitalContract[];
  salaries: SalaryRecord[];
  quotations: Quotation[];
};

function iso(d: string): string {
  return new Date(d).toISOString();
}

function seedStore(): Store {
  const now = iso("2024-03-01T09:00:00Z");

  const categories: Category[] = [
    { id: "cat-web", name: "Web & Mobile" },
    { id: "cat-erp", name: "ERP & Business Systems" },
    { id: "cat-cloud", name: "Cloud & Infrastructure" },
  ];

  const projects: Project[] = [
    {
      id: "proj-flowerp",
      name: "FlowERP",
      description:
        "End-to-end ERP platform covering accounting, HRM, inventory and sales.",
      coverImage: "/ERP1.png",
      image: "/ERP1.png",
      galleryImages: ["/ERP2.png", "/ERP3.png"],
      tags: ["ERP", "Accounting", "HRM"],
      categoryId: "cat-erp",
      projectLink: "/products/flowerp",
      badge: "ERP System",
      iconUrl: "",
      displayType: "ERP System",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "proj-ess",
      name: "Employee Self-Service Portal",
      description:
        "Web portal for payslips, leave requests and HR workflows.",
      coverImage: "/ESS.jpg.jpeg",
      image: "/ESS.jpg.jpeg",
      galleryImages: [],
      tags: ["HR", "Portal"],
      categoryId: "cat-erp",
      projectLink: "/products/software",
      badge: "HR System",
      iconUrl: "",
      displayType: "Web App",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "proj-cloud",
      name: "Managed Cloud Platform",
      description:
        "Secure, monitored cloud hosting for business-critical workloads.",
      coverImage: "/ERP4.png",
      image: "/ERP4.png",
      galleryImages: ["/ERP5.png"],
      tags: ["Cloud", "Hosting", "Security"],
      categoryId: "cat-cloud",
      projectLink: "/services/cloud",
      badge: "Cloud",
      iconUrl: "",
      displayType: "Infrastructure",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "proj-website",
      name: "Corporate Website",
      description: "Responsive marketing website with a lightweight CMS.",
      coverImage: "/ERP5.png",
      image: "/ERP5.png",
      galleryImages: [],
      tags: ["Website", "Design"],
      categoryId: "cat-web",
      projectLink: "/products/custom",
      badge: "Website",
      iconUrl: "",
      displayType: "Website",
      createdAt: now,
      updatedAt: now,
    },
  ];

  const employees: Employee[] = [
    {
      id: "emp-1",
      employeeCode: "EMP-001",
      fullName: "Amina Yusuf",
      email: "amina.yusuf@somsuite.local",
      phone: "+252 61 0000001",
      jobTitle: "Software Engineer",
      department: "Engineering",
      city: "Mogadishu",
      country: "Somalia",
      hireDate: "2023-01-15",
      status: "active",
      notes: "Full-stack engineer on the FlowERP team.",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "emp-2",
      employeeCode: "EMP-002",
      fullName: "Mohamed Ali",
      email: "mohamed.ali@somsuite.local",
      phone: "+252 61 0000002",
      jobTitle: "Account Manager",
      department: "Sales",
      city: "Mogadishu",
      country: "Somalia",
      hireDate: "2022-09-01",
      status: "active",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "emp-3",
      employeeCode: "EMP-003",
      fullName: "Hodan Abdi",
      email: "hodan.abdi@somsuite.local",
      phone: "+252 61 0000003",
      jobTitle: "HR Specialist",
      department: "People",
      city: "Hargeisa",
      country: "Somalia",
      hireDate: "2021-04-20",
      status: "on_leave",
      createdAt: now,
      updatedAt: now,
    },
  ];

  const customers: Customer[] = [
    {
      id: "cust-1",
      customerCode: "CUS-001",
      companyName: "Hormuud Telecom",
      legalName: "Hormuud Telecom Somalia",
      contactName: "Abdi Farah",
      email: "abdi.farah@example.com",
      phone: "+252 61 1111111",
      website: "https://example.com",
      customerType: "Corporate",
      industry: "Telecommunications",
      billingCity: "Mogadishu",
      billingCountry: "Somalia",
      status: "active",
      notes: "ERP and SMS integration customer.",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "cust-2",
      customerCode: "CUS-002",
      companyName: "Dahabshiil Group",
      contactName: "Sahra Ahmed",
      email: "sahra.ahmed@example.com",
      phone: "+252 61 2222222",
      customerType: "Corporate",
      industry: "Financial Services",
      billingCity: "Hargeisa",
      billingCountry: "Somalia",
      status: "active",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "cust-3",
      customerCode: "CUS-003",
      companyName: "Telesom",
      contactName: "Khalid Omar",
      email: "khalid.omar@example.com",
      phone: "+252 61 3333333",
      customerType: "Corporate",
      industry: "Telecommunications",
      billingCity: "Hargeisa",
      billingCountry: "Somalia",
      status: "prospect",
      createdAt: now,
      updatedAt: now,
    },
  ];

  const offeredServices: OfferedService[] = [
    {
      id: "svc-erp",
      serviceCode: "SRV-001",
      name: "ERP Implementation",
      tagline: "Deploy FlowERP across your business.",
      description:
        "Full implementation of the FlowERP platform, including setup, data migration, training and go-live support.",
      deliverables:
        "Configured ERP, migrated master data, staff training, 30-day hypercare.",
      typicalDuration: "8 weeks",
      startingPrice: 5000,
      currency: "USD",
      tags: ["ERP", "Implementation"],
      status: "active",
      sortOrder: 1,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "svc-cloud",
      serviceCode: "SRV-002",
      name: "Cloud Migration",
      tagline: "Move workloads to the cloud with zero downtime.",
      description:
        "Assessment, migration and optimisation of your applications and data to a managed cloud platform.",
      deliverables: "Migration plan, executed cut-over, cost optimisation report.",
      typicalDuration: "4 weeks",
      startingPrice: 3500,
      currency: "USD",
      tags: ["Cloud", "Migration"],
      status: "active",
      sortOrder: 2,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "svc-custom",
      serviceCode: "SRV-003",
      name: "Custom Software Development",
      tagline: "Purpose-built software for your workflows.",
      description:
        "Design and build of custom web and mobile applications tailored to your business processes.",
      deliverables: "Discovery docs, working software, documentation, warranty.",
      typicalDuration: "12 weeks",
      startingPrice: 8000,
      currency: "USD",
      tags: ["Software", "Development"],
      status: "active",
      sortOrder: 3,
      createdAt: now,
      updatedAt: now,
    },
  ];

  const digitalContracts: DigitalContract[] = [
    {
      id: "dc-1",
      contractKind: "customer",
      customerId: "cust-1",
      offeredServiceId: "svc-erp",
      shareToken: "demo-contract",
      title:
        "Client Onboarding Agreement — ERP Implementation — Hormuud Telecom",
      partyName: "Hormuud Telecom · Abdi Farah",
      partyEmail: "abdi.farah@example.com",
      content:
        "SERVICE AGREEMENT\n\nThis Service Agreement is entered into between Somsuite LLC (\"Provider\") and Hormuud Telecom (\"Client\").\n\n1. Scope\nProvider will implement the FlowERP platform as described in the agreed scope of work.\n\n2. Fees\nFees are payable according to the payment schedule in the attached quotation.\n\n3. Term\nThis agreement begins on the effective date and continues until the project is completed.\n\n4. Signatures\nThe parties agree to the terms above by signing below.",
      status: "signed",
      ceoName: "Mohamed Nur",
      ceoSignature:
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iNjAiPjx0ZXh0IHg9IjEwIiB5PSI0MCIgZm9udC1mYW1pbHk9ImN1cnNpdmUiIGZvbnQtc2l6ZT0iMjgiPk1vaGFtZWQgTnVyPC90ZXh0Pjwvc3ZnPg==",
      partySignature:
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iNjAiPjx0ZXh0IHg9IjEwIiB5PSI0MCIgZm9udC1mYW1pbHk9ImN1cnNpdmUiIGZvbnQtc2l6ZT0iMjgiPkFiZGkgRmFyYWg8L3RleHQ+PC9zdmc+",
      signedAt: iso("2024-03-05T11:30:00Z"),
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "dc-2",
      contractKind: "employee",
      employeeId: "emp-1",
      shareToken: "demo-employment",
      title: "Employment Agreement — Amina Yusuf",
      partyName: "Amina Yusuf",
      partyEmail: "amina.yusuf@somsuite.local",
      content:
        "EMPLOYMENT AGREEMENT\n\nThis Employment Agreement is entered into between Somsuite LLC (\"Employer\") and Amina Yusuf (\"Employee\").\n\n1. Position\nEmployee will serve as Software Engineer.\n\n2. Compensation\nCompensation is paid monthly as agreed.\n\n3. Confidentiality\nEmployee agrees to keep company information confidential.\n\n4. Signatures\nThe parties agree to the terms above by signing below.",
      status: "draft",
      ceoName: "Mohamed Nur",
      createdAt: now,
      updatedAt: now,
    },
  ];

  const salaries: SalaryRecord[] = [
    {
      id: "sal-1",
      employeeId: "emp-1",
      amount: 1800,
      currency: "USD",
      period: "2024-01",
      paid: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "sal-2",
      employeeId: "emp-2",
      amount: 1500,
      currency: "USD",
      period: "2024-01",
      paid: false,
      notes: "Pending bank transfer.",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "sal-3",
      employeeId: "emp-1",
      amount: 1800,
      currency: "USD",
      period: "2024-02",
      paid: true,
      createdAt: now,
      updatedAt: now,
    },
  ];

  const quotations: Quotation[] = [
    {
      id: "quo-1",
      quoteNumber: "QT-2024-001",
      customerName: "Telesom",
      customerEmail: "khalid.omar@example.com",
      customerCompany: "Telesom",
      customerAddress: "Hargeisa, Somalia",
      taxPercent: 5,
      validUntil: "2024-06-30",
      status: "sent",
      notes: "Includes annual ERP license and implementation.",
      lines: [
        {
          id: "quo-1-l1",
          quotationId: "quo-1",
          description: "FlowERP annual license",
          quantity: 1,
          unitPrice: 12000,
          sortOrder: 0,
        },
        {
          id: "quo-1-l2",
          quotationId: "quo-1",
          description: "Implementation services (days)",
          quantity: 10,
          unitPrice: 150,
          sortOrder: 1,
        },
      ],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "quo-2",
      quoteNumber: "QT-2024-002",
      customerName: "Dahabshiil Group",
      customerEmail: "sahra.ahmed@example.com",
      customerCompany: "Dahabshiil Group",
      taxPercent: 5,
      validUntil: null,
      status: "draft",
      lines: [
        {
          id: "quo-2-l1",
          quotationId: "quo-2",
          description: "Cloud migration assessment",
          quantity: 1,
          unitPrice: 3500,
          sortOrder: 0,
        },
      ],
      createdAt: now,
      updatedAt: now,
    },
  ];

  const requests: RequestItem[] = [
    {
      id: "req-1",
      name: "Abdi Farah",
      service: "ERP Implementation",
      description:
        "We would like to deploy FlowERP across our finance and HR teams.",
      projectId: "proj-flowerp",
      email: "abdi.farah@example.com",
      phone: "+252 61 1111111",
      company: "Hormuud Telecom",
    },
    {
      id: "req-2",
      name: "Sahra Ahmed",
      service: "Cloud Migration",
      description: "Looking to migrate our internal apps to managed cloud.",
      projectId: "proj-cloud",
      email: "sahra.ahmed@example.com",
      company: "Dahabshiil Group",
    },
  ];

  return {
    categories,
    projects,
    requests,
    employees,
    customers,
    offeredServices,
    digitalContracts,
    salaries,
    quotations,
  };
}

let memoryStore: Store | null = null;

function loadStore(): Store {
  if (typeof window === "undefined") {
    if (!memoryStore) memoryStore = seedStore();
    return memoryStore;
  }
  try {
    const raw = localStorage.getItem(STORE_KEY);
    const parsed = safeJsonParse<Store>(raw);
    if (parsed) return parsed;
  } catch {
    /* ignore corrupt storage */
  }
  const seeded = seedStore();
  saveStore(seeded);
  return seeded;
}

function saveStore(store: Store) {
  memoryStore = store;
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(store));
  } catch {
    /* ignore quota errors */
  }
}

let idCounter = 0;
function uid(prefix: string): string {
  idCounter += 1;
  return `${prefix}-${Date.now().toString(36)}-${idCounter}`;
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function withCategory(project: Project, categories: Category[]): Project {
  return {
    ...project,
    category: categories.find((c) => c.id === project.categoryId),
  };
}

function withProjectRelations(items: RequestItem[], projects: Project[]): RequestItem[] {
  return items.map((r) => ({
    ...r,
    project: projects.find((p) => p.id === r.projectId),
  }));
}

function withContractRelations(
  contract: DigitalContract,
  store: Store
): DigitalContract {
  return {
    ...contract,
    employee: store.employees.find((e) => e.id === contract.employeeId),
    customer: store.customers.find((c) => c.id === contract.customerId),
    offeredService: store.offeredServices.find(
      (s) => s.id === contract.offeredServiceId
    ),
  };
}

function withSalaryRelations(salary: SalaryRecord, store: Store): SalaryRecord {
  return {
    ...salary,
    employee: store.employees.find((e) => e.id === salary.employeeId),
  };
}

const localCmsApi = {
  listCategories: async (): Promise<Category[]> => {
    const store = loadStore();
    return clone(
      store.categories.map((c) => ({
        ...c,
        projects: store.projects.filter((p) => p.categoryId === c.id),
      }))
    );
  },
  createCategory: async (body: { name: string }): Promise<Category> => {
    const store = loadStore();
    const category: Category = { id: uid("cat"), name: body.name };
    store.categories.push(category);
    saveStore(store);
    return clone(category);
  },
  updateCategory: async (
    id: string,
    body: { name: string }
  ): Promise<Category> => {
    const store = loadStore();
    const category = store.categories.find((c) => c.id === id);
    if (!category) throw new CmsApiError(404, "Category not found");
    category.name = body.name;
    saveStore(store);
    return clone(category);
  },
  deleteCategory: async (id: string): Promise<void> => {
    const store = loadStore();
    store.categories = store.categories.filter((c) => c.id !== id);
    saveStore(store);
  },

  listProjects: async (categoryId?: string): Promise<Project[]> => {
    const store = loadStore();
    const items = categoryId
      ? store.projects.filter((p) => p.categoryId === categoryId)
      : store.projects;
    return clone(items.map((p) => withCategory(p, store.categories)));
  },
  createProject: async (body: ProjectUpsertBody): Promise<Project> => {
    const store = loadStore();
    const now = new Date().toISOString();
    const project: Project = {
      id: uid("proj"),
      name: body.name,
      description: body.description ?? "",
      coverImage: body.coverImage ?? body.image ?? "",
      image: body.coverImage ?? body.image ?? "",
      galleryImages: body.galleryImages ?? [],
      tags: body.tags ?? [],
      categoryId: body.categoryId,
      projectLink: body.projectLink ?? "",
      badge: body.badge ?? "",
      iconUrl: body.iconUrl ?? "",
      displayType: body.displayType ?? "",
      createdAt: now,
      updatedAt: now,
    };
    store.projects.push(project);
    saveStore(store);
    return clone(withCategory(project, store.categories));
  },
  updateProject: async (
    id: string,
    body: ProjectUpsertBody
  ): Promise<Project> => {
    const store = loadStore();
    const project = store.projects.find((p) => p.id === id);
    if (!project) throw new CmsApiError(404, "Project not found");
    const cover = body.coverImage ?? body.image ?? project.coverImage;
    Object.assign(project, {
      name: body.name,
      description: body.description ?? project.description,
      coverImage: cover,
      image: cover,
      galleryImages: body.galleryImages ?? project.galleryImages,
      tags: body.tags ?? project.tags,
      categoryId: body.categoryId ?? project.categoryId,
      projectLink: body.projectLink ?? project.projectLink,
      badge: body.badge ?? project.badge,
      iconUrl: body.iconUrl ?? project.iconUrl,
      displayType: body.displayType ?? project.displayType,
      updatedAt: new Date().toISOString(),
    });
    saveStore(store);
    return clone(withCategory(project, store.categories));
  },
  deleteProject: async (id: string): Promise<void> => {
    const store = loadStore();
    store.projects = store.projects.filter((p) => p.id !== id);
    store.requests = store.requests.filter((r) => r.projectId !== id);
    saveStore(store);
  },

  /** Portfolio site — no auth */
  listPublicProjects: async (categoryId?: string): Promise<Project[]> => {
    const store = loadStore();
    const items = categoryId
      ? store.projects.filter((p) => p.categoryId === categoryId)
      : store.projects;
    return clone(items.map((p) => withCategory(p, store.categories)));
  },
  listPublicCategories: async (): Promise<Category[]> => {
    const store = loadStore();
    return clone(store.categories);
  },

  createPublicRequest: async (body: PublicRequestBody): Promise<RequestItem> => {
    const store = loadStore();
    const request: RequestItem = {
      id: uid("req"),
      name: body.name,
      service: body.service,
      description: body.description ?? "",
      projectId: body.projectId ?? "",
      email: body.email,
      phone: body.phone,
      company: body.company,
    };
    store.requests.push(request);
    saveStore(store);
    return clone(request);
  },

  listRequests: async (projectId?: string): Promise<RequestItem[]> => {
    const store = loadStore();
    const items = projectId
      ? store.requests.filter((r) => r.projectId === projectId)
      : store.requests;
    return clone(withProjectRelations(items, store.projects));
  },
  createRequest: async (body: {
    name: string;
    service: string;
    description?: string;
    projectId: string;
    email?: string;
    phone?: string;
    company?: string;
  }): Promise<RequestItem> => {
    const store = loadStore();
    const request: RequestItem = {
      id: uid("req"),
      name: body.name,
      service: body.service,
      description: body.description ?? "",
      projectId: body.projectId,
      email: body.email,
      phone: body.phone,
      company: body.company,
    };
    store.requests.push(request);
    saveStore(store);
    return clone(withProjectRelations([request], store.projects)[0]);
  },
  updateRequest: async (
    id: string,
    body: {
      name: string;
      service: string;
      description?: string;
      projectId: string;
      email?: string;
      phone?: string;
      company?: string;
    }
  ): Promise<RequestItem> => {
    const store = loadStore();
    const request = store.requests.find((r) => r.id === id);
    if (!request) throw new CmsApiError(404, "Request not found");
    Object.assign(request, {
      name: body.name,
      service: body.service,
      description: body.description ?? "",
      projectId: body.projectId,
      email: body.email,
      phone: body.phone,
      company: body.company,
    });
    saveStore(store);
    return clone(
      withProjectRelations([request], store.projects)[0]
    );
  },
  deleteRequest: async (id: string): Promise<void> => {
    const store = loadStore();
    store.requests = store.requests.filter((r) => r.id !== id);
    saveStore(store);
  },

  listEmployees: async (): Promise<Employee[]> => {
    return clone(loadStore().employees);
  },
  getEmployee: async (id: string): Promise<Employee> => {
    const employee = loadStore().employees.find((e) => e.id === id);
    if (!employee) throw new CmsApiError(404, "Employee not found");
    return clone(employee);
  },
  createEmployee: async (body: EmployeeInput): Promise<Employee> => {
    const store = loadStore();
    const now = new Date().toISOString();
    const employee: Employee = {
      ...body,
      id: uid("emp"),
      employeeCode: body.employeeCode || uid("EMP"),
      fullName: body.fullName,
      createdAt: now,
      updatedAt: now,
    };
    store.employees.push(employee);
    saveStore(store);
    return clone(employee);
  },
  updateEmployee: async (
    id: string,
    body: EmployeeInput
  ): Promise<Employee> => {
    const store = loadStore();
    const employee = store.employees.find((e) => e.id === id);
    if (!employee) throw new CmsApiError(404, "Employee not found");
    Object.assign(employee, body, {
      id,
      updatedAt: new Date().toISOString(),
    });
    saveStore(store);
    return clone(employee);
  },
  deleteEmployee: async (id: string): Promise<void> => {
    const store = loadStore();
    store.employees = store.employees.filter((e) => e.id !== id);
    store.salaries = store.salaries.filter((s) => s.employeeId !== id);
    saveStore(store);
  },

  listCustomers: async (): Promise<Customer[]> => {
    return clone(loadStore().customers);
  },
  getCustomer: async (id: string): Promise<Customer> => {
    const customer = loadStore().customers.find((c) => c.id === id);
    if (!customer) throw new CmsApiError(404, "Customer not found");
    return clone(customer);
  },
  createCustomer: async (body: CustomerInput): Promise<Customer> => {
    const store = loadStore();
    const now = new Date().toISOString();
    const customer: Customer = {
      ...body,
      id: uid("cust"),
      customerCode: body.customerCode || uid("CUS"),
      createdAt: now,
      updatedAt: now,
    };
    store.customers.push(customer);
    saveStore(store);
    return clone(customer);
  },
  updateCustomer: async (
    id: string,
    body: CustomerInput
  ): Promise<Customer> => {
    const store = loadStore();
    const customer = store.customers.find((c) => c.id === id);
    if (!customer) throw new CmsApiError(404, "Customer not found");
    Object.assign(customer, body, {
      id,
      updatedAt: new Date().toISOString(),
    });
    saveStore(store);
    return clone(customer);
  },
  deleteCustomer: async (id: string): Promise<void> => {
    const store = loadStore();
    store.customers = store.customers.filter((c) => c.id !== id);
    saveStore(store);
  },

  listOfferedServices: async (): Promise<OfferedService[]> => {
    return clone(loadStore().offeredServices);
  },
  getOfferedService: async (id: string): Promise<OfferedService> => {
    const service = loadStore().offeredServices.find((s) => s.id === id);
    if (!service) throw new CmsApiError(404, "Service not found");
    return clone(service);
  },
  createOfferedService: async (
    body: OfferedServiceInput
  ): Promise<OfferedService> => {
    const store = loadStore();
    const now = new Date().toISOString();
    const service: OfferedService = {
      ...body,
      id: uid("svc"),
      serviceCode: body.serviceCode || uid("SRV"),
      name: body.name,
      description: body.description,
      createdAt: now,
      updatedAt: now,
    };
    store.offeredServices.push(service);
    saveStore(store);
    return clone(service);
  },
  updateOfferedService: async (
    id: string,
    body: OfferedServiceInput
  ): Promise<OfferedService> => {
    const store = loadStore();
    const service = store.offeredServices.find((s) => s.id === id);
    if (!service) throw new CmsApiError(404, "Service not found");
    Object.assign(service, body, {
      id,
      updatedAt: new Date().toISOString(),
    });
    saveStore(store);
    return clone(service);
  },
  deleteOfferedService: async (id: string): Promise<void> => {
    const store = loadStore();
    store.offeredServices = store.offeredServices.filter((s) => s.id !== id);
    saveStore(store);
  },

  listDigitalContracts: async (): Promise<DigitalContract[]> => {
    const store = loadStore();
    return clone(
      store.digitalContracts.map((c) => withContractRelations(c, store))
    );
  },
  getDigitalContract: async (id: string): Promise<DigitalContract> => {
    const store = loadStore();
    const contract = store.digitalContracts.find((c) => c.id === id);
    if (!contract) throw new CmsApiError(404, "Contract not found");
    return clone(withContractRelations(contract, store));
  },
  createDigitalContract: async (
    body: DigitalContractInput
  ): Promise<DigitalContract> => {
    const store = loadStore();
    const now = new Date().toISOString();
    const contract: DigitalContract = {
      ...body,
      id: uid("dc"),
      shareToken: uid("share"),
      status: body.status ?? "draft",
      createdAt: now,
      updatedAt: now,
    };
    store.digitalContracts.push(contract);
    saveStore(store);
    return clone(withContractRelations(contract, store));
  },
  updateDigitalContract: async (
    id: string,
    body: DigitalContractInput
  ): Promise<DigitalContract> => {
    const store = loadStore();
    const contract = store.digitalContracts.find((c) => c.id === id);
    if (!contract) throw new CmsApiError(404, "Contract not found");
    Object.assign(contract, body, {
      id,
      shareToken: contract.shareToken ?? uid("share"),
      updatedAt: new Date().toISOString(),
    });
    saveStore(store);
    return clone(withContractRelations(contract, store));
  },
  deleteDigitalContract: async (id: string): Promise<void> => {
    const store = loadStore();
    store.digitalContracts = store.digitalContracts.filter((c) => c.id !== id);
    saveStore(store);
  },

  getPublicContract: async (token: string): Promise<PublicContractView> => {
    const store = loadStore();
    const contract = store.digitalContracts.find(
      (c) => c.shareToken === token || c.id === token
    );
    if (!contract) throw new CmsApiError(404, "Contract not found");
    const employee = store.employees.find((e) => e.id === contract.employeeId);
    return clone({
      title: contract.title,
      content: contract.content,
      partyName: contract.partyName,
      partyEmail: contract.partyEmail,
      contractKind: contract.contractKind ?? "customer",
      status: contract.status ?? "draft",
      ceoName: contract.ceoName,
      alreadySigned: contract.status === "signed",
      signedAt: contract.signedAt ?? undefined,
      employeeName: employee?.fullName,
    });
  },
  signPublicContract: async (
    token: string,
    signature: string
  ): Promise<{ ok: boolean; status?: string }> => {
    const store = loadStore();
    const contract = store.digitalContracts.find(
      (c) => c.shareToken === token || c.id === token
    );
    if (!contract) throw new CmsApiError(404, "Contract not found");
    contract.partySignature = signature;
    contract.status = "signed";
    contract.signedAt = new Date().toISOString();
    contract.updatedAt = contract.signedAt;
    saveStore(store);
    return { ok: true, status: contract.status };
  },

  listSalaries: async (employeeId?: string): Promise<SalaryRecord[]> => {
    const store = loadStore();
    const items = employeeId
      ? store.salaries.filter((s) => s.employeeId === employeeId)
      : store.salaries;
    return clone(items.map((s) => withSalaryRelations(s, store)));
  },
  getSalary: async (id: string): Promise<SalaryRecord> => {
    const store = loadStore();
    const salary = store.salaries.find((s) => s.id === id);
    if (!salary) throw new CmsApiError(404, "Salary record not found");
    return clone(withSalaryRelations(salary, store));
  },
  createSalary: async (body: SalaryInput): Promise<SalaryRecord> => {
    const store = loadStore();
    const now = new Date().toISOString();
    const salary: SalaryRecord = {
      ...body,
      id: uid("sal"),
      createdAt: now,
      updatedAt: now,
    };
    store.salaries.push(salary);
    saveStore(store);
    return clone(withSalaryRelations(salary, store));
  },
  updateSalary: async (
    id: string,
    body: SalaryInput
  ): Promise<SalaryRecord> => {
    const store = loadStore();
    const salary = store.salaries.find((s) => s.id === id);
    if (!salary) throw new CmsApiError(404, "Salary record not found");
    Object.assign(salary, body, {
      id,
      updatedAt: new Date().toISOString(),
    });
    saveStore(store);
    return clone(withSalaryRelations(salary, store));
  },
  deleteSalary: async (id: string): Promise<void> => {
    const store = loadStore();
    store.salaries = store.salaries.filter((s) => s.id !== id);
    saveStore(store);
  },

  listQuotations: async (): Promise<Quotation[]> => {
    return clone(loadStore().quotations);
  },
  getQuotation: async (id: string): Promise<Quotation> => {
    const quotation = loadStore().quotations.find((q) => q.id === id);
    if (!quotation) throw new CmsApiError(404, "Quotation not found");
    return clone(quotation);
  },
  createQuotation: async (
    body: QuotationUpsertBody
  ): Promise<Quotation> => {
    const store = loadStore();
    const now = new Date().toISOString();
    const id = uid("quo");
    const quotation: Quotation = {
      id,
      quoteNumber: `QT-${new Date().getFullYear()}-${String(
        store.quotations.length + 1
      ).padStart(3, "0")}`,
      customerName: body.customerName,
      customerEmail: body.customerEmail,
      customerCompany: body.customerCompany,
      customerAddress: body.customerAddress,
      taxPercent: body.taxPercent ?? 0,
      validUntil: body.validUntil ?? null,
      status: body.status ?? "draft",
      notes: body.notes,
      lines: body.lines.map((l, i) => ({
        ...l,
        id: `${id}-l${i + 1}`,
        quotationId: id,
        sortOrder: i,
      })),
      createdAt: now,
      updatedAt: now,
    };
    store.quotations.push(quotation);
    saveStore(store);
    return clone(quotation);
  },
  updateQuotation: async (
    id: string,
    body: QuotationUpsertBody
  ): Promise<Quotation> => {
    const store = loadStore();
    const quotation = store.quotations.find((q) => q.id === id);
    if (!quotation) throw new CmsApiError(404, "Quotation not found");
    Object.assign(quotation, {
      customerName: body.customerName,
      customerEmail: body.customerEmail,
      customerCompany: body.customerCompany,
      customerAddress: body.customerAddress,
      taxPercent: body.taxPercent ?? 0,
      validUntil: body.validUntil ?? null,
      status: body.status ?? quotation.status,
      notes: body.notes,
      lines: body.lines.map((l, i) => ({
        ...l,
        id: `${id}-l${i + 1}`,
        quotationId: id,
        sortOrder: i,
      })),
      updatedAt: new Date().toISOString(),
    });
    saveStore(store);
    return clone(quotation);
  },
  deleteQuotation: async (id: string): Promise<void> => {
    const store = loadStore();
    store.quotations = store.quotations.filter((q) => q.id !== id);
    saveStore(store);
  },
};

/* ------------------------------------------------------------------ */
/* PDF helpers (generate a simple branded PDF locally)                 */
/* ------------------------------------------------------------------ */

function escapePdfText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)")
    .replace(/[^\x20-\x7e]/g, " ");
}

function buildPdf(title: string, bodyLines: string[]): Blob {
  const lines: string[] = [
    `BT /F1 16 Tf 50 800 Td (${escapePdfText(title)}) Tj ET`,
  ];
  let y = 770;
  for (const line of bodyLines) {
    if (y < 50) break;
    lines.push(`BT /F1 11 Tf 50 ${y} Td (${escapePdfText(line)}) Tj ET`);
    y -= 16;
  }
  const content = lines.join("\n");
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    `<< /Length ${content.length} >>\nstream\n${content}\nendstream`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [];
  objects.forEach((obj, i) => {
    offsets.push(pdf.length);
    pdf += `${i + 1} 0 obj\n${obj}\nendobj\n`;
  });
  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets) {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  return new Blob([pdf], { type: "application/pdf" });
}

function quotationBody(q: Quotation): string[] {
  const rows = (q.lines ?? []).map(
    (l) =>
      `${l.description} — ${l.quantity} × ${l.unitPrice} = ${(
        l.quantity * l.unitPrice
      ).toFixed(2)}`
  );
  const subtotal = (q.lines ?? []).reduce(
    (sum, l) => sum + l.quantity * l.unitPrice,
    0
  );
  const tax = (subtotal * (q.taxPercent ?? 0)) / 100;
  return [
    `Quotation: ${q.quoteNumber}`,
    `Customer: ${q.customerName}`,
    q.customerCompany ? `Company: ${q.customerCompany}` : "",
    q.customerEmail ? `Email: ${q.customerEmail}` : "",
    q.validUntil ? `Valid until: ${q.validUntil}` : "",
    "",
    ...rows,
    "",
    `Subtotal: ${subtotal.toFixed(2)}`,
    `Tax (${q.taxPercent ?? 0}%): ${tax.toFixed(2)}`,
    `Total: ${(subtotal + tax).toFixed(2)}`,
    q.notes ? `Notes: ${q.notes}` : "",
  ].filter((line) => line !== "");
}

/** Download quotation PDF (branded); caller should revoke the object URL after use. */
export async function fetchQuotationPdfBlob(id: string): Promise<Blob> {
  const quotation = await cmsApi.getQuotation(id);
  return buildPdf("Somsuite Quotation", quotationBody(quotation));
}

/** Download digital contract PDF (branded); caller should revoke the object URL after use. */
export async function fetchDigitalContractPdfBlob(id: string): Promise<Blob> {
  const contract = await cmsApi.getDigitalContract(id);
  return buildPdf(
    contract.title,
    contract.content.split("\n").filter(Boolean)
  );
}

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
// Projects & categories live on the backend when it is configured, so the
// public portfolio and the dashboard share one source of truth.
// ---------------------------------------------------------------------------
const backendPortfolioApi: Partial<typeof localCmsApi> = {
  listCategories: () => backendRequest<Category[]>("/categories"),
  createCategory: (body) =>
    backendRequest<Category>("/categories", { method: "POST", body: JSON.stringify(body) }),
  updateCategory: (id, body) =>
    backendRequest<Category>(`/categories/${id}`, { method: "PUT", body: JSON.stringify(body) }),
  deleteCategory: async (id) => {
    await backendRequest<void>(`/categories/${id}`, { method: "DELETE" });
    await refreshPublicSiteContent();
  },
  listProjects: (categoryId) =>
    backendRequest<Project[]>(`/projects${categoryId ? `?categoryId=${encodeURIComponent(categoryId)}` : ""}`),
  createProject: async (body) => {
    const p = await backendRequest<Project>("/projects", { method: "POST", body: JSON.stringify(body) });
    await refreshPublicSiteContent();
    return p;
  },
  updateProject: async (id, body) => {
    const p = await backendRequest<Project>(`/projects/${id}`, {
      method: "PATCH",
      body: JSON.stringify(body),
    });
    await refreshPublicSiteContent();
    return p;
  },
  deleteProject: async (id) => {
    await backendRequest<void>(`/projects/${id}`, { method: "DELETE" });
    await refreshPublicSiteContent();
  },
  listPublicProjects: (categoryId) =>
    backendRequest<Project[]>(
      `/public/projects${categoryId ? `?categoryId=${encodeURIComponent(categoryId)}` : ""}`
    ),
  listPublicCategories: () => backendRequest<Category[]>("/public/categories"),
};

export const cmsApi: typeof localCmsApi = getBackendUrl()
  ? { ...localCmsApi, ...backendPortfolioApi }
  : localCmsApi;
