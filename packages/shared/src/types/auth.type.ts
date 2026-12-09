import { components } from "./api";
export type AuthLogin = components['schemas']['AuthLogin']

export interface User {
    id: string;
    name: string;
    email: string;
    role: string;
    tenantIds: string[];
    grants: string[];
    denies: string[];
    scope: Record<string, unknown>;
    permissions: string[];
}