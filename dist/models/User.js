export default class UserModel {
    id;
    firstName;
    lastName;
    email;
    role;
    createdAt;
    constructor(firstName, lastName, role = "user", email) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.role = role;
        if (email !== undefined)
            this.email = email;
    }
}
//# sourceMappingURL=User.js.map