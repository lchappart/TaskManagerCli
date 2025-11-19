export type Role = "admin" | "user";
export interface User {
    id?: number;
    firstName: string;
    lastName: string;
    email?: string;
    role: Role;
    createdAt?: string;
}
export default class UserModel implements User {
    id?: number;
    firstName: string;
    lastName: string;
    email?: string;
    role: Role;
    createdAt?: string;
    constructor(firstName: string, lastName: string, role?: Role, email?: string);
}
//# sourceMappingURL=User.d.ts.map