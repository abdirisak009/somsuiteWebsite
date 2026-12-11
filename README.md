# Somsuite Technology

This project has been **migrated from Vite + React Router to Next.js (App Router)**.

## Running the app

- **Development:** `npm run dev` — runs Next.js at [http://localhost:3000](http://localhost:3000)
- **Build:** `npm run build`
- **Start (production):** `npm run start`

The dashboard, contact forms and contract signing need the Django API in
[`backend/`](backend/README.md). Set `NEXT_PUBLIC_CMS_API_URL` to its address before
`npm run dev` or `npm run build` (it is inlined at build time). Without it the marketing pages
still render from built-in defaults, but nobody can sign in to the dashboard.

## Key routes

- `/` — Home  
- `/dashboard` — Admin dashboard (staff sign-in, data from the database)  
- `/login`, `/admin`, `/clients` — Client portal (still browser-only sample data)  
- `/about`, `/services`, `/contact`, `/products/*`, etc. — Marketing pages  

---

## Project info (Lovable)

**URL**: https://lovable.dev/projects/3d3c7c23-cc43-47ef-83e2-022d6e7432cb

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/3d3c7c23-cc43-47ef-83e2-022d6e7432cb) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/3d3c7c23-cc43-47ef-83e2-022d6e7432cb) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/tips-tricks/custom-domain#step-by-step-guide)
