import * as fs from "node:fs";
import * as path from "node:path";

export type ValidatorFn<T> = (obj: Partial<T>, isUpdate?: boolean) => { valid: boolean; errors?: string[] };


export default class DataStore<T extends { id?: number; createdAt?: string }> {
    private filePath: string;
        private validator: ValidatorFn<T> | undefined;

    constructor(resourceFileName: string, validator?: ValidatorFn<T>) {
        const dataDir = path.join(process.cwd(), "src/data");
        if (!fs.existsSync(dataDir)) {
            try {
                fs.mkdirSync(dataDir, { recursive: true });
            } catch (err) {
                throw new Error(`Unable to create data directory: ${String(err)}`);
            }
        }

        this.filePath = path.join(dataDir, resourceFileName);
        this.validator = validator;
        try {
            if (!fs.existsSync(this.filePath)) {
                fs.writeFileSync(this.filePath, JSON.stringify([], null, 2), "utf8");
            } else {
                const content = fs.readFileSync(this.filePath, "utf8");
                const parsed = content ? JSON.parse(content) : null;
                if (!Array.isArray(parsed)) {
                    // Overwrite with empty array to maintain invariant
                    fs.writeFileSync(this.filePath, JSON.stringify([], null, 2), "utf8");
                }
            }
        } catch (err) {
            throw new Error(`Failed to initialize data file ${this.filePath}: ${String(err)}`);
        }
    }

    private readFile(): T[] {
        try {
            const data = fs.readFileSync(this.filePath, "utf8");
            const parsed = data ? JSON.parse(data) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch (err: any) {
            throw new Error(`Erreur lecture des données: ${err?.message ?? String(err)}`);
        }
    }

    private writeFile(items: T[]) {
        try {
            fs.writeFileSync(this.filePath, JSON.stringify(items, null, 2), "utf8");
        } catch (err: any) {
            throw new Error(`Erreur sauvegarde des données: ${err?.message ?? String(err)}`);
        }
    }

    // Read all with optional filter and sort
    readAllTasks() {
        const items = this.readFile();
        return items;
    }

    // Generic read all (alias kept for clarity across resources)
    readAll() {
        return this.readAllTasks();
    }

    findById(id: number): T | undefined {
        const items = this.readFile();
        return items.find((i) => i.id === id);
    }

    create(obj: Omit<T, "id" | "createdAt">): T {
        // validate
        if (this.validator) {
            const { valid, errors } = this.validator(obj as Partial<T>, false);
            if (!valid) throw new Error(`Validation failed: ${errors?.join("; ")}`);
        }

        const items = this.readFile();
        const maxId = items.reduce((acc, cur) => Math.max(acc, cur.id ?? 0), 0);
        const newItem: T = Object.assign({}, obj) as T;
        newItem.id = maxId + 1;
        newItem.createdAt = new Date().toISOString();
        items.push(newItem);
        this.writeFile(items);
        return newItem;
    }

    update(id: number, patch: Partial<T>): T {
        const items = this.readFile();
        const idx = items.findIndex((i) => i.id === id);
        if (idx === -1) throw new Error(`Ressource avec id=${id} non trouvée`);

        const updated = Object.assign({}, items[idx], patch) as T;

        if (this.validator) {
            const { valid, errors } = this.validator(updated as Partial<T>, true);
            if (!valid) throw new Error(`Validation failed: ${errors?.join("; ")}`);
        }

        items[idx] = updated;
        this.writeFile(items);
        return updated;
    }

    delete(id: number): boolean {
        const items = this.readFile();
        const idx = items.findIndex((i) => i.id === id);
        if (idx === -1) return false;
        items.splice(idx, 1);
        this.writeFile(items);
        return true;
    }
}