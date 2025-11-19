export type ValidatorFn<T> = (obj: Partial<T>, isUpdate?: boolean) => {
    valid: boolean;
    errors?: string[];
};
export default class DataStore<T extends {
    id?: number;
    createdAt?: string;
}> {
    private filePath;
    private validator;
    constructor(resourceFileName: string, validator?: ValidatorFn<T>);
    private readFile;
    private writeFile;
    readAllTasks(): T[];
    readAll(): T[];
    findById(id: number): T | undefined;
    create(obj: Omit<T, "id" | "createdAt">): T;
    update(id: number, patch: Partial<T>): T;
    delete(id: number): boolean;
}
//# sourceMappingURL=DataStore.d.ts.map