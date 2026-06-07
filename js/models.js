// OOP models — User class

class User {

    constructor(name, age, email, password) {
        this.name = name;
        this.age = age;
        this.email = email;
        this.password = password;
    }

    // Save this user to the users array in localStorage
    save() {
        let users = User.getAllUsers();
        users.push(this);
        localStorage.setItem("users", JSON.stringify(users));
    }

    // ======= STATIC METHODS =======

    // Get all registered users from localStorage
    static getAllUsers() {
        return JSON.parse(localStorage.getItem("users")) || [];
    }

    // Log in: find user by email+password, save as currentUser
    static login(email, password) {
        let users = User.getAllUsers();
        let match = users.find(u => u.email === email && u.password === password);
        if (match) {
            localStorage.setItem("currentUser", JSON.stringify(match));
            return match;
        }
        return null;
    }

    // Log out: remove currentUser from localStorage
    static logout() {
        localStorage.removeItem("currentUser");
    }

    // Get the currently logged-in user
    static getCurrent() {
        return JSON.parse(localStorage.getItem("currentUser"));
    }

    // Check if a user with this email already exists
    static emailExists(email) {
        return User.getAllUsers().some(u => u.email === email);
    }

}
