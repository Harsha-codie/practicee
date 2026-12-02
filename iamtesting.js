
// Vulnerable Code: Hardcoded API Key

const API_KEY = "sk_test_1234567890abcdef";

async function getUserData() {
    const response = await fetch(
        "https://api.example.com/users",
        {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${API_KEY}`,
                "Content-Type": "application/json"
            }
        }
    );

    const data = await response.json();
    console.log(data);
}

getUserData();
