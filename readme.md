## 🧠 **Rate Limiter & Logger Middleware in Express (TypeScript)**

Welcome to the **4biddencoder.tech** tutorial project!
This repository demonstrates how to build a **custom Rate Limiter middleware** from scratch (using the Token Bucket algorithm) and a **Logger middleware** in Express with TypeScript — along with a built-in request tester using Node.js.

---

## 🚀 **Features**

✅ Built using **TypeScript + Express**
✅ Implements a **custom rate limiter** (no external packages)
✅ Includes a **request logger middleware**
✅ Automatically sends test requests from Node.js when the server starts
✅ Great for learning how **rate limiting** works under the hood

---

## 📁 **Project Structure**

```
.
├── src/
│   ├── rateLimiter.ts        # Custom Token Bucket / Fixed Window rate limiter
│   ├── logger.ts             # Request logger middleware
│   ├── app.ts              # Express app + sendRequest() test script
├── package.json
├── tsconfig.json
└── readme.md
```

---

## ⚙️ **Setup Instructions**

### 1️⃣ Clone this repository

```bash
git clone https://github.com/Myself-Pankaj/custom-ratelimiter.git
cd custom-ratelimiter
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Build or run using TypeScript

You can use either **ts-node** or compile and run from `dist` folder.

#### Option A: Using ts-node (recommended for dev)

```bash
npx ts-node src/index.ts
```

#### Option B: Compile and run

```bash
npm run build
node dist/index.js
```

---

## 🧩 **How It Works**

### 🧱 Middlewares

- **Logger Middleware (`logger.ts`)**
  Logs every incoming request method, URL, and timestamp.

- **Rate Limiter Middleware (`rateLimiter.ts`)**
  Limits the number of requests from the same IP using a `Map`.
  If an IP exceeds the allowed rate, it responds with HTTP **429 (Too Many Requests)**.

### ⚡ App (`app.ts`)

- Sets up Express with both middlewares.
- Defines a route:

  ```ts
  app.get("/", (_req, res) => {
    res.send("<h1>Hello World from 4biddencoder[dot]tech</h1>");
  });
  ```

- After server starts, it automatically sends 10 GET requests using `http.get()` to test your limiter.

---

## 🧪 **Run the Project**

Start your server:

```bash
npm run dev
npm run watch
```

Expected output:

```
Server is running perfectly fine on port : 4000
Sending 10 requests...

Request #1 → Status: 200
Response #1: <h1>Hello World from 4biddencoder[dot]tech</h1>

Request #6 → Status: 429
Response #6: Too Many Requests
```

If you get `429 Too Many Requests`, your **Rate Limiter** is working 🎉

---

## 🧰 **Configuration Tips**

You can modify your rate limiter in `rateLimiter.ts`:

```ts
const MAX_REQUEST = 5; // number of tokens
const REFILL_RATE = 1; // tokens per second
```

You can also tweak:

- `REFILL_RATE` and `MAX_REQUEST` (if using token bucket)
- Cleanup TTL for inactive IPs

---

## 🧠 **Concepts Covered**

- Express middleware fundamentals
- Token Bucket algorithm
- Fixed Window counter logic
- Request throttling and rate limiting
- Asynchronous HTTP requests in Node.js

---

## 🧑‍💻 **Author**

**Pankaj Kholiya**

> Developer & Creator @ [4biddencoder.tech](https://4biddencoder.tech)

---

## 📜 **License**

This project is open source and available under the [MIT License](LICENSE).

---
