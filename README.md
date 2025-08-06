# WAFI WEBSITE

---

## 🔧 Local Development Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

### 2. Install Dependencies

```bash
npm install

```

### 3. **Run the Project Locally**

```bash
npm run dev
```

The app will be running at [http://localhost:3000](http://localhost:3000)

---

## 🛠 Available Scripts

| Script   | Description                           |
| -------- | ------------------------------------- |
| `dev`    | Start development server              |
| `build`  | Compile project for production        |
| `start`  | Start production server (after build) |
| `lint`   | Run ESLint on the project             |
| `format` | Format code using Prettier            |

---

## 🚀 Deployment Instructions

### ✅ **Option 1: Vercel (Recommended for Next.js)**

1. Go to [https://vercel.com](https://vercel.com)
2. Import your GitHub repo
3. Click "Deploy"

> Vercel automatically detects Next.js and handles SSR, API routes, and image optimization.

---

### 🌐 **Option 2: Netlify (for static export)**

1. Run the following to generate static files:

```bash
npm run build
npm run export
```

2. The static site will be in the `out/` folder
3. Deploy `out/` to Netlify

> Note: Only works for projects using `next export` (no SSR or dynamic API routes).

---

### 🖥 **Option 3: Deploy on Custom VPS**

1. SSH into your server
2. Pull your repo or upload project
3. Install Node.js and PM2

```bash
npm install -g pm2
```

4. Install dependencies and build the project

```bash
npm install
npm run build
```

5. Start the app using PM2

```bash
pm2 start npm --name "your-app-name" -- run start
```
