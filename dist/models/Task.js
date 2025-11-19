export default class TaskModel {
    id;
    title;
    completed;
    createdAt;
    constructor(title, completed = false) {
        this.title = title;
        this.completed = completed;
    }
}
//# sourceMappingURL=Task.js.map