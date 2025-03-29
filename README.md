# **Waltz AI Landing Pages**    
 
Waltz AI Landing Pages is a powerful platform that leverages artificial
intelligence to dynamically create, optimize, and personalize landing pages.
With real-time insights, it enables businesses to maximize engagement and
conversion rates by continuously adapting to user behavior.
 
---

## **🌟 Why Choose Waltz AI?**

Traditional A/B testing requires manual analysis and optimization, which can
slow down iteration cycles. Waltz AI simplifies this with AI-enhanced solutions,
delivering responsive and personalized landing page experiences to improve
engagement without requiring constant manual intervention.


## adding test commit
---

## **🚀 Quick Start**

### **Prerequisites**

- **Node.js** v16+ and a package manager such as `npm`, `yarn`, `pnpm`, or
  `bun`.

### **Installation**

Clone the repository, selecting the appropriate branch for the environment
(e.g., `develop` for development or `staging` for testing):

```bash
# Clone the develop branch for development:
git clone -b develop https://github.com/Waltz-AI/frontend.git
cd frontend

# Or clone the staging branch for testing:
git clone -b staging https://github.com/Waltz-AI/frontend.git
cd frontend
```

Install the dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

Start the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Access the application at [http://localhost:3000](http://localhost:3000).

## 🌐 Environments

Development Environment: For development use, push changes to the develop
branch. Accessible at [https://app.dev.waltz-ai.com/]
(https://app.dev.waltz-ai.com/). Testing Environment: For testing use, push
changes to the staging branch. Accessible at [https://app.test.waltz-ai.com/]
(https://app.test.waltz-ai.com/).

## 📂 Project Structure

This project is organized for scalability and maintainability, ensuring that
each feature is modular and easy to manage. Below is an overview of key
directories:

### `app/(main)/agency`

- **Purpose**: Contains authentication flows, including login and signup pages.

### `app/(main)/subaccount/`

- **Purpose**: Hosts the landing page builder and related components.

### `components/`

- **Purpose**: Reusable UI components to maintain consistent design and
  functionality across the application.

### `hooks/`

- **Purpose**: Custom React hooks for encapsulating reusable logic.

### `providers/`

- **Purpose**: Context providers for managing complex state in the builder,
  including builder-provider and builder-actions.

### `utils/`

- **Purpose**: General utility functions for common operations, such as date
  formatting, data conversion, and Supabase utilities.

### `prisma/`

- **Purpose**: Contains Prisma schema, migrations, and ORM configurations.

### 📂 `lib/`

- **Purpose**: A collection of utilities, helper functions, or configurations
  that do not belong to a specific feature but are used throughout the app.

### `types/`

- **Purpose**: TypeScript types, interfaces, and type declarations used
  throughout the app to ensure type safety and consistency.

### 📂 `public/`

- **Purpose**: Static assets like images, fonts, and icons.

## 🛠️ Technology Stack

- **Framework**: Next.js 14 for high-performance SSR and component-based
  architecture.
- **Language**: TypeScript for robust type safety.
- **Styling**: Tailwind CSS for responsive design and streamlined UI.
- **Database**: Prisma ORM with Supabase integration.
- **UI Components**: Shadcn UI and Lucide Icons for consistent design.
- **State Management**: Custom hooks for organized and maintainable state
  control.
- **Form Handling**: `react-hook-form` and `zod` for efficient form management
  and validation.
- **Utilities**: `clsx` for conditional class names, `uuid` for generating
  unique IDs.

# Prisma Schema Sync and Database Update

## 1. Generate Prisma Client

Run the following command to generate the Prisma Client:

```bash
npx prisma generate
```

## 2. Reflect Local Changes in Supabase DB

Apply migrations to update Supabase:

```bash
npm run prisma:migrate <migration_name>
```

## 3. If Warnings Appear

If prompted with "Do you want to continue? All data will be lost," take the
following actions:

- Type "no" to cancel.
- Sync the latest migrations from the backend: Copy the prisma folder
  (containing schema.prisma) from the backend repository. Paste it into your
  frontend project’s repository.
- Re-run the migration command:

```bash
npm run prisma:migrate <migration_name>
```

## Usage

1. **Landing Page Builder**: Users can create and manage landing pages through
   the builder in the subaccount directory.
2. **AI-Driven Enhancements**: Real-time content optimization based on machine
   learning.
3. **Automated Deployments**: The `.github/porter_stack_waltzai-frontend.yaml`
   file manages GitHub workflows for seamless CI/CD.

## 📞 Feedback and Support

For feedback, questions, or issues, please open an issue on the GitHub
repository or contact the development team directly.

