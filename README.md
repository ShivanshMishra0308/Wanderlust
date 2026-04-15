# MERN Major Project

A full-stack web application built using the MERN stack (MongoDB, Express.js, Node.js) with EJS templating for frontend rendering.

---

## Features

- User authentication (Login / Register)
- CRUD operations for Listings
- Add & manage Reviews
- Image upload (Cloudinary integration)
- Form validation (Joi)
- MVC architecture

---

## Project Structure

```
MAJORPROJECT/
│── app.js
│── cloudConfig.js
│── middleware.js
│── schema.js
│── package.json
│
├── controllers/
│   ├── listings.js
│   ├── reviews.js
│   └── users.js
│
├── routes/
│   ├── listing.js
│   ├── review.js
│   └── user.js
│
├── models/
│   ├── listing.js
│   ├── review.js
│   └── user.js
│
├── views/
├── public/
├── utils/
├── init/
│   ├── data.js
│   └── index.js
```

---

## Tech Stack

- Node.js
- Express.js
- MongoDB (Mongoose)
- EJS
- Cloudinary
- Joi

---

## Application Flow

```
Client Request → Routes → Middleware → Controllers → Models → Database → Response
```

---

## Installation

1. Clone the repository:

```
git clone <your-repo-link>
```

2. Navigate to project folder:

```
cd MAJORPROJECT
```

3. Install dependencies:

```
npm install
```

4. Start the server:

```
nodemon app
```

---

## Database Setup

- Make sure MongoDB is running locally
- Seed initial data:

```
node init/index.js
```

---

## Environment Variables

Create a `.env` file and add:

```
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_KEY=your_key
CLOUDINARY_SECRET=your_secret
SESSION_SECRET=your_secret
ATLASDB_URL=Atlas_url
```

---

## 💡 Future Improvements

- Add pagination
- Improve UI design
- Add REST API version
- Deploy on cloud (Render / Vercel)

---

## 👨‍💻 Author

**Shivansh Mishra**
