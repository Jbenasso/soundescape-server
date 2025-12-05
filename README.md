# SoundScape Server

Backend API for the SoundScape music platform. Provides RESTful endpoints for managing music albums.

## Features

- **GET** `/api/albums` - Retrieve all albums
- **GET** `/api/albums/:id` - Get specific album
- **POST** `/api/albums` - Add new album
- **PUT** `/api/albums/:id` - Update album
- **DELETE** `/api/albums/:id` - Delete album

## Installation

```bash
npm install
```

## Running Locally

```bash
npm start
```

Server runs on `http://localhost:3000`

## Deployment to Render

1. Push code to GitHub
2. Create new Web Service on Render
3. Connect your GitHub repository
4. Use these settings:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment**: Node

## API Documentation

Visit the root URL to see interactive API documentation with example requests.

## Technologies

- Node.js
- Express
- Joi (validation)
- CORS
