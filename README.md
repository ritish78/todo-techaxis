# How to use:

1. Git clone
2. Install dependencies of both backend and client
3. Need to provide environment variables in backend
4. Run dev server of both

- Regiter User:

```
http://localhost:5000/api/v1/auth/register
POST

Body:
{
    "email": "rajeshhamal@email.com",
    "password": "password123",
    "confirmPassword": "password123"
}
```

- Login:

```
http://localhost:5000/api/v1/auth/login
POST

Body:
{
    "email": "rajeshhamal@email.com",
    "password": "password123"
}
```

- Create a todo:

```
http://localhost:5000/api/v1/todo
POST

Body:
{
    "title": "Test todo",
    "description": "This is just a test at TechAxis/JobAxle."
}
```

- Get todo by its id:

```
http://localhost:5000/api/v1/todo/:id
E.g. http://localhost:5000/api/v1/todo/69e4adc689c3518bdc6b016d
GET
{
    "todo": {
        "_id": "69e4adc689c3518bdc6b016d",
        "title": "Test todo",
        "description": "This is just a test at TechAxis/JobAxle.",
        "status": "Not Started",
        "owner": {
            "_id": "69e4a467e6e54c41d26b9f3c",
            "email": "rajeshhamal@email.com",
            "createdAt": "2026-04-19T09:46:15.648Z",
            "updatedAt": "2026-04-19T09:46:15.648Z",
            "__v": 0
        },
        "createdAt": "2026-04-19T10:26:14.935Z",
        "updatedAt": "2026-04-19T10:26:14.935Z",
        "__v": 0
    }
}
```

- Get list of all todos of the current user (has to be logged in):

```
http://localhost:5000/api/v1/todo
GET

{
    "todos": [
        {
            "_id": "69e4adc689c3518bdc6b016d",
            "title": "Test todo",
            "description": "This is just a test at TechAxis/JobAxle.",
            "status": "Not Started",
            "owner": "69e4a467e6e54c41d26b9f3c",
            "createdAt": "2026-04-19T10:26:14.935Z",
            "updatedAt": "2026-04-19T10:26:14.935Z",
            "__v": 0
        }
    ]
}
```
