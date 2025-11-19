import DataStore from "../storage/DataStore.js";
import TaskModel from "../models/Task.js";
import { validateTask, validateUser } from "../validators/strategies.js";
import UserModel from "../models/User.js";
export default class Cli {
    tasksStore;
    usersStore;
    constructor() {
        this.tasksStore = new DataStore("tasks.json", validateTask);
        this.usersStore = new DataStore("users.json", validateUser);
    }
    makeAction(action, args) {
        switch (action) {
            case "tasks:list":
                return this.listTasks();
            case "tasks:create":
                return this.create(`${args[0]}`);
            case "tasks:get":
                return this.get(Number(args[0]));
            case "tasks:update": {
                const id = Number(args[0]);
                const patch = {};
                if (args[1] !== undefined)
                    patch.title = args[1];
                if (args[2] !== undefined)
                    patch.completed = args[2] === "true";
                return this.update(id, patch);
            }
            case "tasks:delete":
                return this.delete(Number(args[0]));
            case "users:list":
                return this.listUsers();
            case "users:create":
                return this.createUser(`${args[0]}`, `${args[1]}`, args[2] ? `${args[2]}` : undefined, args[3]);
            case "users:get":
                return this.getUser(Number(args[0]));
            case "users:update": {
                const id = Number(args[0]);
                const patch = {};
                if (args[1] !== undefined)
                    patch.firstName = args[1];
                if (args[2] !== undefined)
                    patch.lastName = args[2];
                if (args[3] !== undefined)
                    patch.role = args[3];
                if (args[4] !== undefined)
                    patch.email = args[4];
                return this.updateUser(id, patch);
            }
            case "users:delete":
                return this.deleteUser(Number(args[0]));
            default:
                throw new Error(`Action '${action}' inconnue. Tapez 'help' pour la liste des commandes.`);
        }
    }
    // -- Formatting helpers (minimal ANSI colors)
    color(text, code) {
        return `\u001b[${code}m${text}\u001b[0m`;
    }
    green(text) { return this.color(text, 32); }
    red(text) { return this.color(text, 31); }
    yellow(text) { return this.color(text, 33); }
    bold(text) { return this.color(text, 1); }
    formatTaskHeader() {
        return `${this.bold("ID")}  ${this.bold("Title")}  ${this.bold("Done")}  ${this.bold("CreatedAt")}`;
    }
    formatTaskLine(t) {
        const id = t.id?.toString().padEnd(2, " ") ?? "-";
        const title = t.title.length > 40 ? t.title.slice(0, 37) + "..." : t.title.padEnd(40, " ");
        const done = t.completed ? this.green("✔") : this.red("✖");
        const created = t.createdAt ? new Date(t.createdAt).toLocaleString() : "-";
        return `${id}  ${title}  ${done}  ${created}`;
    }
    listTasks() {
        const items = this.tasksStore.readAllTasks();
        if (!items || items.length === 0) {
            console.log(this.yellow("Aucune tâche trouvée."));
            return;
        }
        console.log(this.formatTaskHeader());
        for (const t of items) {
            console.log(this.formatTaskLine(t));
        }
    }
    create(title) {
        if (!title || title.trim() === "")
            throw new Error("Titre de la tâche manquant. Usage: tasks:create <title>");
        const t = new TaskModel(title.trim(), false);
        const created = this.tasksStore.create(t);
        console.log(this.green(`Tâche créée (id=${created.id}) : `) + created.title);
        return created;
    }
    get(id) {
        if (Number.isNaN(id) || id <= 0)
            throw new Error("Identifiant invalide. Usage: tasks:get <id>");
        const found = this.tasksStore.findById(id);
        if (!found) {
            console.log(this.yellow(`Tâche avec id=${id} non trouvée.`));
            return;
        }
        console.log(this.formatTaskHeader());
        console.log(this.formatTaskLine(found));
        return found;
    }
    update(id, patch) {
        if (Number.isNaN(id) || id <= 0)
            throw new Error("Identifiant invalide. Usage: tasks:update <id> [title] [completed]");
        if (!patch || (patch.title === undefined && patch.completed === undefined)) {
            throw new Error("Aucun champ à mettre à jour fourni.");
        }
        const updated = this.tasksStore.update(id, patch);
        console.log(this.green(`Tâche mise à jour (id=${id}).`));
        console.log(this.formatTaskHeader());
        console.log(this.formatTaskLine(updated));
        return updated;
    }
    delete(id) {
        if (Number.isNaN(id) || id <= 0)
            throw new Error("Identifiant invalide. Usage: tasks:delete <id>");
        const ok = this.tasksStore.delete(id);
        if (!ok) {
            console.log(this.yellow(`Aucune tâche avec id=${id}, rien supprimé.`));
            return false;
        }
        console.log(this.green(`Tâche id=${id} supprimée.`));
        return true;
    }
    // Users
    formatUserHeader() {
        return `${this.bold("ID")}  ${this.bold("FirstName")} ${this.bold("LastName")} ${this.bold("Email")} ${this.bold("Role")}  ${this.bold("CreatedAt")}`;
    }
    formatUserLine(u) {
        const id = u.id?.toString().padEnd(2, " ") ?? "-";
        const first = u.firstName.padEnd(10, " ");
        const last = u.lastName.padEnd(10, " ");
        const email = (u.email ?? "-").padEnd(20, " ");
        const role = u.role;
        const created = u.createdAt ? new Date(u.createdAt).toLocaleString() : "-";
        return `${id}  ${first} ${last} ${email} ${role.padEnd(5, " ")}  ${created}`;
    }
    listUsers() {
        const items = this.usersStore.readAll();
        if (!items || items.length === 0) {
            console.log(this.yellow("Aucun utilisateur trouvé."));
            return;
        }
        console.log(this.formatUserHeader());
        for (const u of items)
            console.log(this.formatUserLine(u));
    }
    createUser(firstName, lastName, role = "user", email) {
        if (!firstName || !lastName)
            throw new Error("Prénom et nom obligatoires. Usage: users:create <firstName> <lastName> [role] [email]");
        const u = new UserModel(firstName.trim(), lastName.trim(), role, email);
        const created = this.usersStore.create(u);
        console.log(this.green(`Utilisateur créé (id=${created.id}) : `) + `${created.firstName} ${created.lastName}`);
        return created;
    }
    getUser(id) {
        if (Number.isNaN(id) || id <= 0)
            throw new Error("Identifiant invalide. Usage: users:get <id>");
        const found = this.usersStore.findById(id);
        if (!found) {
            console.log(this.yellow(`Utilisateur avec id=${id} non trouvé.`));
            return;
        }
        console.log(this.formatUserHeader());
        console.log(this.formatUserLine(found));
        return found;
    }
    updateUser(id, patch) {
        if (Number.isNaN(id) || id <= 0)
            throw new Error("Identifiant invalide. Usage: users:update <id> [firstName] [lastName] [role] [email]");
        if (!patch || (patch.firstName === undefined && patch.lastName === undefined && patch.role === undefined && patch.email === undefined)) {
            throw new Error("Aucun champ à mettre à jour fourni.");
        }
        const updated = this.usersStore.update(id, patch);
        console.log(this.green(`Utilisateur mis à jour (id=${id}).`));
        console.log(this.formatUserHeader());
        console.log(this.formatUserLine(updated));
        return updated;
    }
    deleteUser(id) {
        if (Number.isNaN(id) || id <= 0)
            throw new Error("Identifiant invalide. Usage: users:delete <id>");
        const ok = this.usersStore.delete(id);
        if (!ok) {
            console.log(this.yellow(`Aucun utilisateur avec id=${id}, rien supprimé.`));
            return false;
        }
        console.log(this.green(`Utilisateur id=${id} supprimé.`));
        return true;
    }
}
//# sourceMappingURL=Cli.js.map