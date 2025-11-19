import type { Task } from "../models/Task.js";
import type { User } from "../models/User.js";
export default class Cli {
    private tasksStore;
    private usersStore;
    constructor();
    makeAction(action: string, args: string[]): boolean | void | Task | User;
    private color;
    private green;
    private red;
    private yellow;
    private bold;
    private formatTaskHeader;
    private formatTaskLine;
    listTasks(): void;
    create(title: string): Task;
    get(id: number): Task | undefined;
    update(id: number, patch: Partial<Task>): Task;
    delete(id: number): boolean;
    private formatUserHeader;
    private formatUserLine;
    listUsers(): void;
    createUser(firstName: string, lastName: string, role?: any, email?: string): User;
    getUser(id: number): User | undefined;
    updateUser(id: number, patch: Partial<User>): User;
    deleteUser(id: number): boolean;
}
//# sourceMappingURL=Cli.d.ts.map