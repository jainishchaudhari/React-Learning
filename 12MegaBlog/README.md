# MegaBlog

A React blog where authors can write rich-text posts, upload cover images, and edit or delete their work. I built MegaBlog as part of my [React Learning](https://github.com/jainishchaudhari/React-Learning) repository to practice connecting a React interface to Appwrite authentication, databases, and file storage.

## How it works

- **Accounts** — Sign up with an email and password, sign in, and restore the current session on refresh. Redux Toolkit tracks the signed-in user.
- **Writing** — React Hook Form manages the title, slug, content, cover image, and publication status. TinyMCE runs locally from `public/tinymce/`.
- **Publishing** — The title generates a URL slug. For example, `My First Post` becomes `/post/my-first-post`. Appwrite uses the slug as the document ID, so changing the title later keeps the original link.
- **Reading** — Home requests active posts. The signed-in All Posts page requests all posts the current user can read.
- **Editing** — Authors see Edit and Delete controls on their posts. Updating text keeps the existing cover image unless the author selects a replacement.

## Run locally

Use Node.js 22.12+ or 24 with npm and an Appwrite project.

### 1. Install the app

```bash
git clone https://github.com/jainishchaudhari/React-Learning.git
cd React-Learning/12MegaBlog
npm ci
```

If you downloaded only the project folder, run `npm ci` in the directory containing `package.json`.

### 2. Configure Appwrite

Add a Web platform for `localhost` and enable email/password authentication. Create a database, a posts collection, and a storage bucket for cover images.

Use these exact attribute names in the collection.

| Attribute | Suggested type | Stored value |
| --- | --- | --- |
| `title` | String | Post title |
| `content` | Long string | HTML from TinyMCE |
| `featuredImage` | String | Storage file ID |
| `status` | String | `active` or `inactive` |
| `userId` | String | Author's Appwrite account ID |

The slug is stored as `$id`. No separate slug attribute is needed. Allow enough space in `content` for HTML markup.

Grant signed-in authors permission to create documents and upload files. Configure document and file permissions so authors can edit and delete only their own work. Grant readers access to published posts and their cover images. The Home page filter alone does not make inactive posts private.

### 3. Set environment variables

Copy `.env.sample` to `.env.local` in `12MegaBlog/`. Fill in the values from your Appwrite project.

```dotenv
VITE_APPWRITE_URL=https://<region>.cloud.appwrite.io/v1
VITE_APPWRITE_PROJECT_ID=<project-id>
VITE_APPWRITE_DATABASE_ID=<database-id>
VITE_APPWRITE_COLLECTION_ID=<collection-id>
VITE_APPWRITE_BUCKET_ID=<bucket-id>
```

Use the exact API endpoint shown in Appwrite. Vite exposes these values to the browser. Keep server API keys and passwords out of this file.

### 4. Start the development server

```bash
npm run dev
```

Open the local URL printed by Vite. Restart the server after changing environment variables.

## Try the full workflow

1. Create an account and publish an active post with a unique slug and cover image.
2. Open it from Home, refresh the page, and check that the post and image load.
3. Edit only the title. Verify that the original URL and cover image still work.
4. Replace the cover image and check the updated post.
5. Delete the test post and verify that its document and image are removed from Appwrite.

## Code guide

| Path | Responsibility |
| --- | --- |
| [src/main.jsx](src/main.jsx) | React Router routes and Redux provider |
| [src/App.jsx](src/App.jsx) | Session initialization and shared layout |
| [src/store/](src/store/) | Authentication state and actions |
| [src/appwrite/](src/appwrite/) | Account, database, and storage operations |
| [src/components/post-form/PostForm.jsx](src/components/post-form/PostForm.jsx) | Shared create and edit form |
| [src/pages/](src/pages/) | Home, authentication, and post pages |

## Development commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite with hot reload |
| `npm run build` | Generate the production bundle in `dist/` |
| `npm run preview` | Preview the built app locally |
| `npx eslint src` | Check application code without scanning bundled TinyMCE files |

## Before public deployment

This is a learning project. Sanitize rich-text HTML before rendering it, verify author permissions with a second account, and add visible error messages for failed uploads and saves.

**Author** · [Jainish Chaudhari](https://github.com/jainishchaudhari)
