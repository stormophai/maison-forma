# MAISON FORMA — Backend & Supabase Setup Guide

The catalog works **immediately out of the box** using a persistent local JSON store (`data/catalog.json`) and local image uploads (`public/uploads/`), with full Admin CRUD, authentication, and inquiry persistence.

When you are ready to connect **Supabase** for cloud Postgres storage, Supabase Auth, and Supabase Storage buckets:

1. **Create a Supabase Project** at [supabase.com](https://supabase.com).
2. **Run the Database & Storage Schema**:
   Open the **SQL Editor** in your Supabase dashboard and execute [`supabase/schema.sql`](./supabase/schema.sql).
3. **Set Environment Variables**:
   Create `.env.local` in the project root:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   ADMIN_PASSWORD=choose-a-strong-admin-password
   ADMIN_SESSION_SECRET=choose-a-long-random-signing-secret
   ```
4. **Restart the Next.js Server**:
   `src/lib/db.ts` and `src/app/api/upload/route.ts` automatically switch to Supabase Postgres & `catalog-images` storage once those variables are present.
5. **Admin Login**:
   Visit `/admin`. You can sign in using your `ADMIN_PASSWORD` or with a Supabase Auth user created in your Supabase Authentication dashboard.
