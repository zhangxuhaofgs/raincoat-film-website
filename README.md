# Puyang Aoxiang B2B Factory Website

Professional English B2B website for satin bonnets, shower caps and custom hair protection products.

## Local Preview

```bash
npm run dev -- --port 3000
```

Open `http://localhost:3000`.

## Admin Login

Local default credentials:

- Email: `admin@example.com`
- Password: `Admin123456`

Set `ADMIN_EMAIL`, `ADMIN_PASSWORD` and `AUTH_SECRET` in production.

## Database And Deployment

The project includes a PostgreSQL Prisma schema in `prisma/schema.prisma`.

For quick local editing, the site currently uses `data/site-data.json` plus uploaded images in `public/uploads`. For Vercel production, configure:

- `DATABASE_URL` for PostgreSQL
- Persistent image storage such as Vercel Blob, S3 or Cloudinary if uploads must survive redeploys
- `RESEND_API_KEY`, `INQUIRY_TO_EMAIL` and `INQUIRY_FROM_EMAIL` for inquiry email notifications

## Commands

```bash
npm run build
npm run prisma:generate
npm run prisma:push
```
