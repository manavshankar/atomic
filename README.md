# UI Resources Hub

A fullstack web application that offers a collection of resources, tools, and templates for designing user interfaces. Built with React.js, Node.js, Express.js, MongoDB, and Tailwind CSS.

## Features

- Browse UI resources by category
- Search and filter resources
- View detailed information about each resource
- Responsive design for all devices

## Tech Stack

- **Frontend**: React.js, Tailwind CSS, Lucide React (icons)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Routing**: React Router
- **HTTP Client**: Axios

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)

### Installation

1. Clone the repository
2. Install dependencies:
   ```
   npm install
   ```
3. Create a `.env` file in the root directory with the following variables:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/ui-resources-hub
   ```

### Running the Application

1. Start the backend server:
   ```
   npm run server
   ```

2. Start the frontend development server:
   ```
   npm run dev
   ```

3. To run both concurrently:
   ```
   npm run dev:all
   ```

### Seeding the Database

To populate the database with initial data:

```
node server/data/seed.js
```

## Project Structure

```
ui-resources-hub/
├── public/
├── server/
│   ├── models/
│   ├── routes/
│   ├── data/
│   └── index.js
├── src/
│   ├── api/
│   ├── components/
│   ├── pages/
│   ├── App.tsx
│   └── main.tsx
├── .env
├── package.json
└── README.md
```

## API Endpoints

### Resources

- `GET /api/resources` - Get all resources
- `GET /api/resources/:id` - Get resource by ID
- `GET /api/resources/category/:categoryId` - Get resources by category
- `POST /api/resources` - Create a new resource
- `PATCH /api/resources/:id` - Update a resource
- `DELETE /api/resources/:id` - Delete a resource

### Categories

- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get category by ID
- `POST /api/categories` - Create a new category
- `PATCH /api/categories/:id` - Update a category
- `DELETE /api/categories/:id` - Delete a category

## License

MIT