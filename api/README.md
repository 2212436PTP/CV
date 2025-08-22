# Node.js Portfolio API

This is a Node.js backend API that demonstrates backend development skills for the portfolio website.

## Features

- **Express.js** server with security middleware
- **Rate limiting** for API protection
- **CORS** configuration for cross-origin requests
- **Helmet** for security headers
- **RESTful API** endpoints
- **Error handling** middleware
- **Input validation**

## API Endpoints

### Health Check
```
GET /api/health
```
Returns server status and basic information.

### Skills
```
GET /api/skills
```
Returns technical skills data with proficiency levels.

### Projects
```
GET /api/projects
```
Returns portfolio projects information.

### Contact
```
POST /api/contact
```
Handles contact form submissions.

**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello, I'd like to discuss a project."
}
```

## Installation

```bash
cd api
npm install
```

## Running the Server

```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

The server will run on `http://localhost:5000`

## Environment Variables

Create a `.env` file in the api directory:

```
PORT=5000
NODE_ENV=development
```

## Security Features

- Rate limiting (100 requests per 15 minutes per IP)
- Helmet.js security headers
- CORS configuration
- Input validation
- Error handling

## Testing

```bash
npm test
```

This API demonstrates:
- Modern Node.js development practices
- Security best practices
- RESTful API design
- Error handling
- Input validation
- Rate limiting
- CORS handling
