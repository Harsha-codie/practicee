
import requests

# Security violation: Hardcoded API key
API_KEY = "sk_live_1234567890abcdef"

def get_user_data():
    url = "https://api.example.com/users"

    headers = {
        "Authorization": f"Bearer {API_KEY}"
    }

    response = requests.get(url, headers=headers)

    if response.status_code == 200:
        print(response.json())
    else:
        print("API request failed")

get_user_data()
