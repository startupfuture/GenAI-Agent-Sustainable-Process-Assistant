# Sustainable Process Assistant

## Objective
This application serves as a generative AI agent, specifically a chat assistant designed to provide guidance and insights on sustainability. It aims to help users understand and implement more sustainable practices in various contexts.

## Technologies Used
*   **Frontend:** React with TypeScript
*   **Build Tool:** Vite
*   **AI Integration:** Generative AI API (via `aiService.ts`)

## Local Installation

To set up and run this project locally, follow these steps:

### Prerequisites
*   Node.js (LTS version recommended)
*   npm (comes with Node.js) or Yarn

### Setup

1.  **Install dependencies:**
    ```bash
    npm install
    # or if you use yarn
    # yarn install
    ```

2.  **Environment Variables:**
    Create a `.env` file in the root directory of the project. This file should contain your Generative AI API key:
    ```
    VITE_AI_API_KEY=YOUR_API_KEY_HERE
    ```
    Replace `YOUR_API_KEY_HERE` with your actual Gemini API key.

3.  **Run the application:**
    ```bash
    npm run dev
    # or if you use yarn
    # yarn dev
    ```
    The application will typically run on `http://localhost:5173` (or another port if 5173 is in use). Open your web browser and navigate to this address.