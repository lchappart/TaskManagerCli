export interface Task {
    id?: number;
    title: string;
    completed: boolean;
    createdAt?: string;
}

export default class TaskModel implements Task {
    id?: number;
    title: string;
    completed: boolean;
    createdAt?: string;

    constructor(title: string, completed = false) {
        this.title = title;
        this.completed = completed;
    }
}