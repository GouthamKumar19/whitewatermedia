# API Usage Examples

This document provides practical examples of using the Authentication API.

## cURL Examples

### Register a New User

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "Password123"
  }'
```

### Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "Password123"
  }'
```

### Get Profile

```bash
curl -X GET http://localhost:3000/api/auth/profile \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### Update Profile

```bash
curl -X PUT http://localhost:3000/api/auth/profile \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Doe",
    "email": "jane@example.com"
  }'
```

### Change Password

```bash
curl -X PUT http://localhost:3000/api/auth/change-password \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "currentPassword": "Password123",
    "newPassword": "NewPassword456"
  }'
```

### Refresh Token

```bash
curl -X POST http://localhost:3000/api/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{
    "refreshToken": "YOUR_REFRESH_TOKEN"
  }'
```

### Logout

```bash
curl -X POST http://localhost:3000/api/auth/logout \
  -H "Content-Type: application/json" \
  -d '{
    "refreshToken": "YOUR_REFRESH_TOKEN"
  }'
```

### Delete Account

```bash
curl -X DELETE http://localhost:3000/api/auth/account \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

## JavaScript/Node.js Examples

### Using fetch API

```javascript
// Register
async function register(name, email, password) {
  const response = await fetch('http://localhost:3000/api/auth/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ name, email, password })
  });
  
  const data = await response.json();
  
  if (data.success) {
    localStorage.setItem('accessToken', data.data.accessToken);
    localStorage.setItem('refreshToken', data.data.refreshToken);
  }
  
  return data;
}

// Login
async function login(email, password) {
  const response = await fetch('http://localhost:3000/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email, password })
  });
  
  const data = await response.json();
  
  if (data.success) {
    localStorage.setItem('accessToken', data.data.accessToken);
    localStorage.setItem('refreshToken', data.data.refreshToken);
  }
  
  return data;
}

// Get Profile
async function getProfile() {
  const accessToken = localStorage.getItem('accessToken');
  
  const response = await fetch('http://localhost:3000/api/auth/profile', {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${accessToken}`
    }
  });
  
  return await response.json();
}

// Update Profile
async function updateProfile(name, email) {
  const accessToken = localStorage.getItem('accessToken');
  
  const response = await fetch('http://localhost:3000/api/auth/profile', {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ name, email })
  });
  
  return await response.json();
}

// Refresh Token
async function refreshToken() {
  const refreshToken = localStorage.getItem('refreshToken');
  
  const response = await fetch('http://localhost:3000/api/auth/refresh', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ refreshToken })
  });
  
  const data = await response.json();
  
  if (data.success) {
    localStorage.setItem('accessToken', data.data.accessToken);
    localStorage.setItem('refreshToken', data.data.refreshToken);
  }
  
  return data;
}

// Logout
async function logout() {
  const refreshToken = localStorage.getItem('refreshToken');
  
  await fetch('http://localhost:3000/api/auth/logout', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ refreshToken })
  });
  
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
}
```

## Python Examples

### Using requests library

```python
import requests

BASE_URL = 'http://localhost:3000/api/auth'

# Register
def register(name, email, password):
    response = requests.post(
        f'{BASE_URL}/register',
        json={
            'name': name,
            'email': email,
            'password': password
        }
    )
    return response.json()

# Login
def login(email, password):
    response = requests.post(
        f'{BASE_URL}/login',
        json={
            'email': email,
            'password': password
        }
    )
    return response.json()

# Get Profile
def get_profile(access_token):
    response = requests.get(
        f'{BASE_URL}/profile',
        headers={
            'Authorization': f'Bearer {access_token}'
        }
    )
    return response.json()

# Update Profile
def update_profile(access_token, name=None, email=None):
    data = {}
    if name:
        data['name'] = name
    if email:
        data['email'] = email
    
    response = requests.put(
        f'{BASE_URL}/profile',
        headers={
            'Authorization': f'Bearer {access_token}'
        },
        json=data
    )
    return response.json()

# Change Password
def change_password(access_token, current_password, new_password):
    response = requests.put(
        f'{BASE_URL}/change-password',
        headers={
            'Authorization': f'Bearer {access_token}'
        },
        json={
            'currentPassword': current_password,
            'newPassword': new_password
        }
    )
    return response.json()

# Refresh Token
def refresh_token(refresh_token):
    response = requests.post(
        f'{BASE_URL}/refresh',
        json={
            'refreshToken': refresh_token
        }
    )
    return response.json()

# Logout
def logout(refresh_token):
    response = requests.post(
        f'{BASE_URL}/logout',
        json={
            'refreshToken': refresh_token
        }
    )
    return response.json()

# Example usage
if __name__ == '__main__':
    # Register
    result = register('John Doe', 'john@example.com', 'Password123')
    print(result)
    
    if result['success']:
        access_token = result['data']['accessToken']
        refresh_token_value = result['data']['refreshToken']
        
        # Get Profile
        profile = get_profile(access_token)
        print(profile)
        
        # Update Profile
        updated = update_profile(access_token, name='Jane Doe')
        print(updated)
```

## Postman Collection

You can import this JSON into Postman to test the API:

```json
{
  "info": {
    "name": "Authentication API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "variable": [
    {
      "key": "baseUrl",
      "value": "http://localhost:3000/api/auth"
    },
    {
      "key": "accessToken",
      "value": ""
    },
    {
      "key": "refreshToken",
      "value": ""
    }
  ],
  "item": [
    {
      "name": "Register",
      "request": {
        "method": "POST",
        "url": "{{baseUrl}}/register",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"name\": \"John Doe\",\n  \"email\": \"john@example.com\",\n  \"password\": \"Password123\"\n}"
        }
      }
    },
    {
      "name": "Login",
      "request": {
        "method": "POST",
        "url": "{{baseUrl}}/login",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"email\": \"john@example.com\",\n  \"password\": \"Password123\"\n}"
        }
      }
    },
    {
      "name": "Get Profile",
      "request": {
        "method": "GET",
        "url": "{{baseUrl}}/profile",
        "header": [
          {
            "key": "Authorization",
            "value": "Bearer {{accessToken}}"
          }
        ]
      }
    },
    {
      "name": "Update Profile",
      "request": {
        "method": "PUT",
        "url": "{{baseUrl}}/profile",
        "header": [
          {
            "key": "Authorization",
            "value": "Bearer {{accessToken}}"
          },
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"name\": \"Jane Doe\",\n  \"email\": \"jane@example.com\"\n}"
        }
      }
    },
    {
      "name": "Change Password",
      "request": {
        "method": "PUT",
        "url": "{{baseUrl}}/change-password",
        "header": [
          {
            "key": "Authorization",
            "value": "Bearer {{accessToken}}"
          },
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"currentPassword\": \"Password123\",\n  \"newPassword\": \"NewPassword456\"\n}"
        }
      }
    },
    {
      "name": "Refresh Token",
      "request": {
        "method": "POST",
        "url": "{{baseUrl}}/refresh",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"refreshToken\": \"{{refreshToken}}\"\n}"
        }
      }
    },
    {
      "name": "Logout",
      "request": {
        "method": "POST",
        "url": "{{baseUrl}}/logout",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"refreshToken\": \"{{refreshToken}}\"\n}"
        }
      }
    },
    {
      "name": "Delete Account",
      "request": {
        "method": "DELETE",
        "url": "{{baseUrl}}/account",
        "header": [
          {
            "key": "Authorization",
            "value": "Bearer {{accessToken}}"
          }
        ]
      }
    }
  ]
}
```

## Testing Token Expiration

To test token expiration handling, set a short expiration time in your `.env` file:

```env
JWT_EXPIRES_IN=10s
```

Then after 10 seconds, your access token will expire and you'll need to use the refresh token to get a new one.
