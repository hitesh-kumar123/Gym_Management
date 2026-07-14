# Auric — Gym & Fitness Studio SaaS Platform

Auric is a premium, multi-tenant gym and health club management platform. It streamlines operations for gym owners by providing automated Authorize.net billing, customized subdomains, tokenized liability waivers, and hardware-free camera QR check-ins.

---

## 🚀 Key Features

*   **Custom Subdomains:** Every gym owner gets a dedicated workspace checkout and registration flow under their own subdomain (e.g., `goldgym.thinkauric.com`).
*   **Authorize.net Payments:** Integrated automated billing profiles and credit card checkouts for members.
*   **Camera QR Check-Ins:** Real-time checking and validation of member profiles using a device's built-in camera (no separate scanning hardware required).
*   **Tokenized Liability Waivers:** Automated PDF/online waiver signing flows with client details.
*   **Dashboard & RBAC:** Comprehensive dashboards for owners (admins) and members with distinct roles and access controls.

---

## 🛠️ Technology Stack

*   **Framework:** [Next.js 16 (App Router)](https://nextjs.org/)
*   **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
*   **Database & Auth:** [Supabase (PostgreSQL & Supabase Auth)](https://supabase.com/)
*   **Language:** [TypeScript](https://www.typescriptlang.org/)

---

## 💻 Local Development Setup

Follow these steps to run the project locally on your machine.

### Prerequisites
*   [Node.js](https://nodejs.org/) (version 18 or higher)
*   [Git](https://git-scm.com/)
*   A Supabase project (for database and authentication)

### 1. Clone the Repository
```bash
git clone https://github.com/hitesh-kumar123/Gym_Management.git
cd Gym_Management
```

### 2. Configure Environment Variables
Create a file named `.env` in the root of the project and populate it with your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Run the Development Server
To launch the server locally:
```bash
npm run dev
```

> [!IMPORTANT]
> **Windows OS Compilation Note:** 
> Next.js 16 uses Turbopack by default. On Windows, compiling Tailwind CSS v4 with Turbopack can cause an infinite compiler loop (100% CPU hang). 
>
> The `npm run dev` script has been pre-configured to run with Webpack (`next dev --webpack`) to resolve this issue and keep your local server fast and responsive.

Open [http://localhost:3000](http://localhost:3000) in your browser to view the homepage.

---

## 🤝 How to Contribute

We welcome contributions from the developer community! To contribute to this project, follow the standard pull request workflow:

### 1. Fork the Project
Click the **Fork** button at the top-right of this GitHub page to create a copy of this repository on your GitHub account.

### 2. Clone Your Fork
Clone the forked repository to your local machine:
```bash
git clone https://github.com/YOUR_USERNAME/Gym_Management.git
cd Gym_Management
```

### 3. Create a Feature Branch
Create a new branch with a descriptive name for your feature or bug fix:
```bash
git checkout -b feature/amazing-feature
```

### 4. Make Your Changes
Write your code, adhere to typescript and eslint rules, and ensure styling matches the design system.

### 5. Verify the Build
Before committing, make sure the project compiles and passes all checks:
```bash
npm run build
```

### 6. Commit and Push
Commit your changes with a clear message:
```bash
git add .
git commit -m "Add some amazing feature"
```
Push the branch to your GitHub fork:
```bash
git push origin feature/amazing-feature
```

### 7. Open a Pull Request (PR)
Go to the original `Gym_Management` repository on GitHub. You should see a banner prompt to open a Pull Request. Click **Compare & pull request**, describe your changes, and submit!

---

## 📂 Project Structure

```text
Gym_Management/
├── src/
│   ├── app/                 # Next.js pages, layouts, and API routes
│   │   ├── api/             # API endpoints
│   │   ├── dashboard/       # Core application shell and panels
│   │   ├── subdomains/      # Tenant subdomain routes (AcceptCheckout)
│   │   └── page.tsx         # Home landing page
│   ├── components/          # Reusable shared UI components
│   └── utils/
│       ├── payments/        # Payment gateway API integrations
│       └── supabase/        # Supabase SSR clients and caching helpers
├── supabase/                # SQL Schema migrations and milestone files
├── package.json
└── tsconfig.json
```
