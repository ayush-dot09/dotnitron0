This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

## Environment Setup

### Local Development
1. Create a `.env` file in the root directory
2. Add the following variables:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   PAYLOAD_SECRET=your_secret_key
   PAYLOAD_CONFIG_PATH=payload.config.ts
   ```

### Production Environment
1. Configure these environment variables in your hosting platform (e.g., Vercel):
   - `MONGODB_URI`: Your production MongoDB connection string
   - `PAYLOAD_SECRET`: Your production secret key
   - `PAYLOAD_CONFIG_PATH=payload.config.ts`
   - `NEXT_PUBLIC_SERVER_URL`: Your production URL (e.g., https://your-domain.com)

## Content Management with Payload CMS

### Accessing the Admin Panel
1. Start your development server: `npm run dev` (for local development)
2. Access the admin panel:
   - Local development: [http://localhost:3000/admin](http://localhost:3000/admin)
   - Production: `https://your-domain.com/admin` (replace with your actual domain)
3. Log in with your admin credentials
4. If this is your first time:
   - Local: Create an admin account when prompted
   - Production: Contact your system administrator for credentials

### Posting Blogs and Insights

Both blogs and insights are managed through the Posts collection in Payload CMS, differentiated by their `postType` field.

#### Creating a New Blog Post
1. In the admin panel, navigate to "Posts" in the sidebar
2. Click the "+ Create New" button
3. Fill in the following required fields:
   - Title: Your blog post title
   - Post Type: Select "blog"
   - Slug: URL-friendly version of your title (auto-generated but can be customized)
   - Hero Image: Upload or select a featured image (16:9 ratio recommended)
   - Categories: Select or create relevant categories
   - Content: Use the rich text editor to write your blog content
4. Optional fields:
   - Meta Title & Description: For SEO optimization
   - Author information
   - Publication date
5. Click "Save" to create your blog post
6. The post will appear at `/blogs` once published

#### Creating a New Insight
1. Follow the same steps as creating a blog, but:
   - Set Post Type to "insight"
   - Pay special attention to the Hero Image as it's prominently displayed
2. Additional considerations for insights:
   - Keep titles concise as they appear in cards
   - Choose impactful featured images
   - Categories are displayed on insight cards
3. The insight will appear at `/insights` once published

### Tips for Content Management
- Use categories consistently across posts
- Optimize images before uploading
- Preview your content before publishing
- Use the rich text editor's formatting options for better readability
- Add meta descriptions for better SEO

### Content Structure
- Blogs appear at: `/blogs/[slug]`
- Insights appear at: `/insights/[slug]`
- Both types support categories, tags, and featured images
- Rich text editor supports:
  - Text formatting
  - Images and media
  - Links and embeds
  - Code blocks
  - Lists and tables
