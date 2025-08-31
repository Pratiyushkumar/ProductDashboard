# Product Dashboard

A React application for managing products with CRUD operations using React Query and REST API integration.

## Tech Stack

- React 19
- TypeScript
- Vite
- React Query
- Axios

## Setup

1. Clone the repository:
```
git clone <repository-url>
cd product-dashboard
```

2. Install Dependecies
```
pnpm install
```

3. Configure environment variables: Create a .env file in the root directory:
```
VITE_MODE="development" //change mode="prod" if deploying on server
VITE_API_URL="https://dummyjson.com/"
```

4. Start development server:
```
pnpm dev
```

## Usage
The application provides the following features:
1. View products with pagination
2. Add new products
3. Edit existing products
4. Delete products

Products are fetched from the DummyJSON API with the following endpoints
1. GET `/products`: Fetch products list
2. POST `/products/add`: Add new product
3. PUT `/products/{id}`: Update product
4. DELETE `/products/{id}`: Delete product