# Video Streaming Website

This is a video streaming website that uses Node.js, Express, and Bunny.net for secure video delivery.

## Features

- Home page with a grid of video thumbnails
- Secure video player with token-authenticated Bunny.net URLs
- User login system to protect video content
- Search and category pages for video filtering
- Responsive, mobile-friendly design

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd <repository-directory>
```

### 2. Install Dependencies

Install the required npm packages by running:

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root of the project and add the following environment variables. You can use the `.env.example` file as a template.

```
# Bunny.net Configuration
BUNNY_PULL_ZONE_HOSTNAME=your-pull-zone.b-cdn.net
BUNNY_SECURITY_KEY=your-security-key

# Session Configuration
SESSION_SECRET=a-secure-secret-key-that-you-should-change
```

Replace the placeholder values with your actual Bunny.net credentials and a secure session secret.

### 4. Start the Server

Once you have configured the environment variables, you can start the server by running:

```bash
node app.js
```

The application will be running on `http://localhost:3000`.

## User Credentials

You can log in with the following credentials:

-   **Email:** `user@example.com`
-   **Password:** `password`
