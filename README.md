# Product CRUD API

A beginner-friendly REST API built with Node.js and Express.js. Product data is stored in memory in a JavaScript array, so data resets whenever the server restarts.

## Requirements

- Node.js and npm
- Postman, Thunder Client, or another HTTP client

## Installation

```bash
npm install
npm start
```

The server runs at `http://localhost:3000`.

## Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/products` | Create a product |
| GET | `/products` | Get all products |
| GET | `/products/:id` | Get one product by ID |
| PUT | `/products/:id` | Update a product |
| DELETE | `/products/:id` | Delete a product |

## Example request bodies

### Create a product

Send a `POST` request to `http://localhost:3000/products` with JSON:

```json
{
  "name": "Laptop",
  "price": 250000,
  "description": "A used business laptop"
}
```

Choose **Body → raw → JSON** in Postman or Thunder Client.

### Update a product

Send a `PUT` request to `http://localhost:3000/products/1` with any fields you want to change:

```json
{
  "price": 230000
}
```

## Test sequence

1. `POST /products` to create a product.
2. `GET /products` to see all products.
3. `GET /products/1` to retrieve the first product.
4. `PUT /products/1` to update it.
5. `DELETE /products/1` to delete it.
6. `GET /products/1` again to confirm it returns a 404 response.

IDs start at 1 and increase for each created product. Because storage is in memory, all products disappear when the server process stops.

## Upload to GitHub

Create an empty repository on GitHub, then run these commands from this project folder (replace the URL with your own repository URL):

```bash
git init
git add .
git commit -m "Build product CRUD API"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/product-crud-api.git
git push -u origin main
```

Do not upload `node_modules`; it is excluded by `.gitignore`.
