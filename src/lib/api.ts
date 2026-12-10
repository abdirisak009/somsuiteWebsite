import { safeJsonParse } from "@/lib/safe-json";

/**
 * Frontend-only client-portal data layer.
 *
 * The REST backend has been removed. This module keeps the original exported
 * API surface but serves an in-memory/localStorage demo store instead of
 * calling a server.
 */

export type GetToken = () => string | null;

let tokenProvider: GetToken = () => null;

export function setApiTokenProvider(fn: GetToken) {
  tokenProvider = fn;
}

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public body?: unknown
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export type ApiRequestInit = RequestInit & { skipAuth?: boolean };

const STORE_KEY = "somsuite_api_store_v1";

type Store = {
  clients: Client[];
  systems: System[];
  websites: Website[];
  services: Service[];
  supportMessages: SupportMessage[];
  users: User[];
};

function now(): string {
  return new Date().toISOString();
}

function seedStore(): Store {
  const ts = now();
  const clients: Client[] = [
    {
      id: "client-1",
      companyName: "Hormuud Telecom",
      contactEmail: "abdi.farah@example.com",
      phone: "+252 61 1111111",
      createdAt: ts,
      updatedAt: ts,
      _count: { systems: 1, websites: 1, services: 1 },
    },
    {
      id: "client-2",
      companyName: "Dahabshiil Group",
      contactEmail: "sahra.ahmed@example.com",
      phone: "+252 61 2222222",
      createdAt: ts,
      updatedAt: ts,
      _count: { systems: 0, websites: 0, services: 1 },
    },
  ];

  const systems: System[] = [
    {
      id: "system-1",
      name: "FlowERP Production",
      type: "ERP",
      status: "live",
      domain: "erp.example.com",
      notes: "Primary ERP instance.",
      clientId: "client-1",
    },
  ];

  const websites: Website[] = [
    {
      id: "website-1",
      domain: "example.com",
      techStack: "Next.js",
      clientId: "client-1",
    },
  ];

  const services: Service[] = [
    {
      id: "service-1",
      type: "Managed Hosting",
      status: "active",
      startDate: "2024-01-01",
      expiryDate: "2025-01-01",
      clientId: "client-1",
    },
    {
      id: "service-2",
      type: "ERP Support",
      status: "active",
      startDate: "2024-02-01",
      expiryDate: "2025-02-01",
      clientId: "client-2",
    },
  ];

  const supportMessages: SupportMessage[] = [
    {
      id: "support-1",
      subject: "Invoice access",
      message: "Could you resend the latest invoice?",
      clientId: "client-1",
      createdAt: ts,
    },
  ];

  const users: User[] = [
    {
      id: "user-1",
      name: "Admin User",
      email: "admin@somsuite.local",
      role: "ADMIN",
      clientId: null,
      createdAt: ts,
    },
    {
      id: "user-2",
      name: "Abdi Farah",
      email: "abdi.farah@example.com",
      role: "CLIENT",
      clientId: "client-1",
      client: { id: "client-1", companyName: "Hormuud Telecom" },
      createdAt: ts,
    },
  ];

  return { clients, systems, websites, services, supportMessages, users };
}

let memoryStore: Store | null = null;

function loadStore(): Store {
  if (typeof window === "undefined") {
    if (!memoryStore) memoryStore = seedStore();
    return memoryStore;
  }
  try {
    const parsed = safeJsonParse<Store>(localStorage.getItem(STORE_KEY));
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

export const api = {
  get: async <T>(_path: string, _options?: ApiRequestInit): Promise<T> => {
    throw new ApiError("Local data layer — use a typed helper instead", 501);
  },
  post: async <T>(
    _path: string,
    _data?: unknown,
    _options?: ApiRequestInit
  ): Promise<T> => {
    throw new ApiError("Local data layer — use a typed helper instead", 501);
  },
  patch: async <T>(
    _path: string,
    _data?: unknown,
    _options?: ApiRequestInit
  ): Promise<T> => {
    throw new ApiError("Local data layer — use a typed helper instead", 501);
  },
  delete: async <T>(_path: string, _options?: ApiRequestInit): Promise<T> => {
    throw new ApiError("Local data layer — use a typed helper instead", 501);
  },
  request: async <T>(
    _path: string,
    _options?: ApiRequestInit
  ): Promise<T> => {
    throw new ApiError("Local data layer — use a typed helper instead", 501);
  },
};

// Auth
export type LoginResponse = {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: "ADMIN" | "STAFF" | "CLIENT";
    clientId: string | null;
    client: {
      id: string;
      companyName: string;
      contactEmail: string;
      phone: string | null;
    } | null;
  };
};

export async function login(email: string, _password: string): Promise<LoginResponse> {
  return {
    token: "static-demo-token",
    user: {
      id: "user-1",
      name: "Admin User",
      email: email.trim() || "admin@somsuite.local",
      role: "ADMIN",
      clientId: null,
      client: null,
    },
  };
}

// Me (current user + client data)
export type UserProfile = {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "STAFF" | "CLIENT";
  clientId: string | null;
  client: {
    id: string;
    companyName: string;
    contactEmail: string;
    phone: string | null;
  } | null;
};

export type ClientDataResponse = {
  client: UserProfile["client"] extends infer C ? (C extends { id: string } ? C & { createdAt?: string; updatedAt?: string } : null) : null;
  systems: Array<{ id: string; name: string; type: string; status: string; domain?: string | null; notes?: string | null }>;
  websites: Array<{ id: string; domain: string; techStack?: string | null }>;
  services: Array<{ id: string; type: string; status: string; startDate: string; expiryDate: string }>;
  supportMessages: Array<{ id: string; subject: string; message: string; createdAt: string }>;
};

export async function getMe(): Promise<UserProfile> {
  const token = tokenProvider();
  return {
    id: "user-1",
    name: "Admin User",
    email: token ? "admin@somsuite.local" : "guest@somsuite.local",
    role: "ADMIN",
    clientId: null,
    client: null,
  };
}

export async function getClientData(): Promise<ClientDataResponse> {
  const store = loadStore();
  const client = store.clients[0] ?? null;
  return clone({
    client,
    systems: store.systems.filter((s) => s.clientId === client?.id),
    websites: store.websites.filter((w) => w.clientId === client?.id),
    services: store.services.filter((s) => s.clientId === client?.id),
    supportMessages: store.supportMessages.filter(
      (m) => m.clientId === client?.id
    ),
  });
}

// Clients (admin/staff)
export type Client = {
  id: string;
  companyName: string;
  contactEmail: string;
  phone: string | null;
  createdAt: string;
  updatedAt: string;
  _count?: { systems: number; websites: number; services: number };
};

export async function getClients(): Promise<Client[]> {
  return clone(loadStore().clients);
}

export async function getClient(id: string) {
  const store = loadStore();
  const client = store.clients.find((c) => c.id === id);
  if (!client) throw new ApiError("Client not found", 404);
  return clone({
    ...client,
    systems: store.systems.filter((s) => s.clientId === id),
    websites: store.websites.filter((w) => w.clientId === id),
    services: store.services.filter((s) => s.clientId === id),
    supportMessages: store.supportMessages.filter((m) => m.clientId === id),
  });
}

export async function createClient(data: {
  companyName: string;
  contactEmail: string;
  phone?: string;
}) {
  const store = loadStore();
  const client: Client = {
    id: uid("client"),
    companyName: data.companyName,
    contactEmail: data.contactEmail,
    phone: data.phone ?? null,
    createdAt: now(),
    updatedAt: now(),
  };
  store.clients.push(client);
  saveStore(store);
  return clone(client);
}

export async function updateClient(
  id: string,
  data: Partial<{ companyName: string; contactEmail: string; phone: string | null }>
) {
  const store = loadStore();
  const client = store.clients.find((c) => c.id === id);
  if (!client) throw new ApiError("Client not found", 404);
  Object.assign(client, data, { updatedAt: now() });
  saveStore(store);
  return clone(client);
}

export async function deleteClient(id: string) {
  const store = loadStore();
  store.clients = store.clients.filter((c) => c.id !== id);
  saveStore(store);
}

// Systems
export type System = {
  id: string;
  name: string;
  type: string;
  status: string;
  domain: string | null;
  notes: string | null;
  clientId: string;
  client?: { id: string; companyName: string };
};

export async function getSystems(clientId?: string) {
  const store = loadStore();
  const items = clientId
    ? store.systems.filter((s) => s.clientId === clientId)
    : store.systems;
  return clone(items);
}

export async function createSystem(data: {
  name: string;
  type: string;
  status?: string;
  domain?: string;
  notes?: string;
  clientId: string;
}) {
  const store = loadStore();
  const system: System = {
    id: uid("system"),
    name: data.name,
    type: data.type,
    status: data.status ?? "active",
    domain: data.domain ?? null,
    notes: data.notes ?? null,
    clientId: data.clientId,
  };
  store.systems.push(system);
  saveStore(store);
  return clone(system);
}

export async function updateSystem(
  id: string,
  data: Partial<{
    name: string;
    type: string;
    status: string;
    domain: string | null;
    notes: string | null;
  }>
) {
  const store = loadStore();
  const system = store.systems.find((s) => s.id === id);
  if (!system) throw new ApiError("System not found", 404);
  Object.assign(system, data);
  saveStore(store);
  return clone(system);
}

export async function deleteSystem(id: string) {
  const store = loadStore();
  store.systems = store.systems.filter((s) => s.id !== id);
  saveStore(store);
}

// Websites
export type Website = {
  id: string;
  domain: string;
  techStack: string | null;
  clientId: string;
  client?: { id: string; companyName: string };
};

export async function getWebsites(clientId?: string) {
  const store = loadStore();
  const items = clientId
    ? store.websites.filter((w) => w.clientId === clientId)
    : store.websites;
  return clone(items);
}

export async function createWebsite(data: {
  domain: string;
  techStack?: string;
  clientId: string;
}) {
  const store = loadStore();
  const website: Website = {
    id: uid("website"),
    domain: data.domain,
    techStack: data.techStack ?? null,
    clientId: data.clientId,
  };
  store.websites.push(website);
  saveStore(store);
  return clone(website);
}

export async function updateWebsite(
  id: string,
  data: Partial<{ domain: string; techStack: string | null }>
) {
  const store = loadStore();
  const website = store.websites.find((w) => w.id === id);
  if (!website) throw new ApiError("Website not found", 404);
  Object.assign(website, data);
  saveStore(store);
  return clone(website);
}

export async function deleteWebsite(id: string) {
  const store = loadStore();
  store.websites = store.websites.filter((w) => w.id !== id);
  saveStore(store);
}

// Services
export type Service = {
  id: string;
  type: string;
  status: string;
  startDate: string;
  expiryDate: string;
  clientId: string;
  client?: { id: string; companyName: string };
};

export async function getServices(clientId?: string) {
  const store = loadStore();
  const items = clientId
    ? store.services.filter((s) => s.clientId === clientId)
    : store.services;
  return clone(items);
}

export async function createService(data: {
  type: string;
  startDate?: string;
  expiryDate?: string;
  clientId: string;
}) {
  const store = loadStore();
  const service: Service = {
    id: uid("service"),
    type: data.type,
    status: "active",
    startDate: data.startDate ?? now(),
    expiryDate: data.expiryDate ?? now(),
    clientId: data.clientId,
  };
  store.services.push(service);
  saveStore(store);
  return clone(service);
}

export async function updateService(
  id: string,
  data: Partial<{
    type: string;
    startDate: string;
    expiryDate: string;
    status: string;
  }>
) {
  const store = loadStore();
  const service = store.services.find((s) => s.id === id);
  if (!service) throw new ApiError("Service not found", 404);
  Object.assign(service, data);
  saveStore(store);
  return clone(service);
}

export async function deleteService(id: string) {
  const store = loadStore();
  store.services = store.services.filter((s) => s.id !== id);
  saveStore(store);
}

// Support
export type SupportMessage = {
  id: string;
  subject: string;
  message: string;
  clientId: string;
  createdAt: string;
  client?: { id: string; companyName: string };
};

export async function getSupportMessages(clientId?: string) {
  const store = loadStore();
  const items = clientId
    ? store.supportMessages.filter((m) => m.clientId === clientId)
    : store.supportMessages;
  return clone(items);
}

export async function createSupportMessage(data: {
  subject: string;
  message: string;
  clientId?: string;
}) {
  const store = loadStore();
  const message: SupportMessage = {
    id: uid("support"),
    subject: data.subject,
    message: data.message,
    clientId: data.clientId ?? store.clients[0]?.id ?? "",
    createdAt: now(),
  };
  store.supportMessages.push(message);
  saveStore(store);
  return clone(message);
}

// Users (admin only)
export type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  clientId: string | null;
  createdAt: string;
  client?: { id: string; companyName: string } | null;
};

export async function getUsers() {
  return clone(loadStore().users);
}

export async function createUser(data: {
  name: string;
  email: string;
  password: string;
  role?: string;
  clientId?: string;
}) {
  const store = loadStore();
  const user: User = {
    id: uid("user"),
    name: data.name,
    email: data.email,
    role: data.role ?? "STAFF",
    clientId: data.clientId ?? null,
    createdAt: now(),
  };
  store.users.push(user);
  saveStore(store);
  return clone(user);
}

export async function updateUser(
  id: string,
  data: Partial<{
    name: string;
    email: string;
    password: string;
    role: string;
    clientId: string | null;
  }>
) {
  const store = loadStore();
  const user = store.users.find((u) => u.id === id);
  if (!user) throw new ApiError("User not found", 404);
  const { password: _password, ...rest } = data;
  Object.assign(user, rest);
  saveStore(store);
  return clone(user);
}

export async function deleteUser(id: string) {
  const store = loadStore();
  store.users = store.users.filter((u) => u.id !== id);
  saveStore(store);
}
