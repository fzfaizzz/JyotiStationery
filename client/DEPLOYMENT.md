# Deployment Guide: Jyoti Stationers

Ready to launch? Follow these simple steps to host your application on the web.

## 1. Hosting the Client (React)
The best platform for React is **Vercel** or **Netlify**.

1.  **Vercel**:
    - Sign in at [Vercel.com](https://vercel.com/) with GitHub.
    - Click "Add New" → "Project".
    - Import your repository.
    - Under **Environment Variables**, add these from your `.env.production`:
        - `VITE_SUPABASE_URL`
        - `VITE_SUPABASE_ANON_KEY`
        - `VITE_API_URL` (Point this to your backend URL).
    - Click **Deploy**.

## 2. Hosting the Backend (Node.js)
The best platforms are **Render.com** or **Railway.app**.

1.  **Render**:
    - Sign in at [Render.com](https://render.com/).
    - Click "New" → "Web Service".
    - Select your repository.
    - **Build Command**: `npm install`
    - **Start Command**: `node server.js` (Ensure you are in the `server` directory).
    - Add these **Environment Variables**:
        - `SUPABASE_URL`
        - `SUPABASE_SERVICE_ROLE_KEY`
        - `PORT=5000`
    - Click **Create Web Service**.

## 3. Final Connection
Once your backend is live (e.g., `https://jyoti-backend.onrender.com`), go back to your **Vercel** settings and update the `VITE_API_URL` to that address.

> [!IMPORTANT]
> **Supabase URL**: Make sure your Supabase dashboard allows your new domain in the **Authentication → Site URL** settings for redirection to work properly.

---
**Congratulations! Your Premium Stationery Shop is now live!**
