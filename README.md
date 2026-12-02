# Sundar S — Portfolio

A responsive React/Vite portfolio with an Express, MongoDB, and Mongoose API. On an empty database, the backend seeds the sample projects and skills; admin-managed projects, skills, certificates, and contact messages are persisted by the API.

## Run locally

1. Install Node.js 20+ and MongoDB.
2. Copy `backend/.env.example` to `backend/.env` and set `MONGODB_URI`, a random `JWT_SECRET` of at least 32 characters, and a strong `ADMIN_PASSWORD`.
3. From the repository root, run `npm install`, then `npm run dev`.
4. Open `http://localhost:5173`. The API listens on `http://localhost:5000`.

To email contact-form notifications, configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_SECURE`, and `CONTACT_TO`. Messages are stored even when SMTP is not configured; the API tells the sender if delivery could not be completed.

Set `VITE_API_URL` in the frontend environment when the API is hosted at a different origin, and set `CLIENT_ORIGIN` in the backend to the deployed frontend origin. Set `API_PUBLIC_URL` to the externally reachable backend URL so uploaded image links work correctly. Never put backend secrets in frontend environment variables.

## Portfolio content

Update the profile, education placeholder, social links, profile image path, editable statistics, and starter project content in `frontend/src/data.js`. Replace `frontend/public/profile-placeholder.svg` with a supplied portrait and replace placeholder project links with actual URLs. Skills, projects, and certificates can also be maintained in the password-protected admin panel. Certificates are intentionally empty until real credentials are provided.

The resume preview uses the same editable portfolio data. Choose **Preview / Save as PDF** and use the browser print dialog to save a PDF. Uploads are limited to JPEG, PNG, WebP, or GIF files up to 5 MB.

## Admin

The first administrator is initialized from `ADMIN_EMAIL` and `ADMIN_PASSWORD` when the backend starts. There is no public registration endpoint. Use the small **Admin** link in the footer to sign in and manage portfolio records or review/delete messages. Admin API operations require a signed JWT. Admin uploads are stored in the backend's `uploads` directory.

## Deploy

Deploy `frontend` as a static Vite site and `backend` as a Node service. Configure the environment variables above on the backend, use a managed MongoDB connection string, and use persistent storage for `UPLOAD_DIR` if uploaded images must survive service restarts.

For Vercel, keep the project root at the repository root, use `npm run build` as the build command, and set the output directory to `frontend/dist`. Set `VITE_API_URL` to the deployed backend URL ending in `/api`, and configure the backend's `CLIENT_ORIGIN` to the Vercel site origin to enable live portfolio data and contact submissions. The frontend build invokes Vite through Node directly so it does not depend on execute permissions for npm's generated `.bin/vite` launcher. If the API is unavailable, production visitors see the starter content without a technical error banner; development still shows the diagnostic.
