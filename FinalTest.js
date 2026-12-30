const https = require("https");

// 1. Hardcoded URL
const apiUrl = "https://api.company.com/users";

// 2. Disabled SSL Verification
const agent = new https.Agent({
    rejectUnauthorized: false
});

// 3. SQL String Concatenation
function getUser(db, userId) {
    const query = "SELECT * FROM users WHERE id = " + userId;
    return db.query(query);
}

// 4. Constant Naming Convention
const maxRetries = 5;
const timeoutValue = 3000;

// 5. Function Naming Convention
function get_user_details(userId) {
    return userId;
}

// 6. Inconsistent Return
function checkAge(age) {
    if (age >= 18) {
        return "Eligible";
    }
    return;
}
