export type Role = 'staff' | 'admin' | 'superAdmin';
export interface Staff {
    id: number;
    name: string;
    email: string;
    role: Role;
    password: string;
}
