# Backend API

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create `.env` file:**
   Copy `.env.example` to `.env` and fill in your actual values:
   ```bash
   cp .env.example .env
   ```

3. **Update `.env` with your credentials:**
   - `MONGODB_URI`: Your MongoDB connection string
   - `JWT_SECRET`: A strong random secret for JWT tokens
   - `PORT`: Server port (default: 3000)

4. **Run the server:**
   ```bash
   npm run dev
   ```

## Environment Variables

- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT token signing
- `PORT`: Port number for the server
