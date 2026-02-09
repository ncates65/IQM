# AI Backend with Node.js and Gemini

This project implements a Node.js Express backend that processes text prompts using Google's Gemini AI.

## Setup

1.  **Install Dependencies** (if not already done):
    ```bash
    npm install
    ```

2.  **Environment Configuration**:
    - Copy `.env.example` to `.env`:
        - Windows: `copy .env.example .env`
        - Mac/Linux: `cp .env.example .env`
    - Open `.env` and paste your valid `GEMINI_API_KEY`.

3.  **Run Locally**:
    ```bash
    node server.js
    ```
    The server will start on `http://localhost:3000`.

## API Usage

-   **Endpoint**: `POST /chat`
-   **Headers**: `Content-Type: application/json`
-   **Body**:
    ```json
    {
      "prompt": "Tell me a joke"
    }
    ```

## Deployment (Hostinger)

1.  Push this code to your GitHub repository.
2.  Connect your repository to your Hostinger Node.js deployment.
3.  In the Hostinger dashboard, navigate to **Environment Variables**.
4.  Add `GEMINI_API_KEY` with your actual API key value.
5.  Hostinger should automatically restart the server.
