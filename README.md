# 📚 Books Management API - CI/CD Pipeline Project

A **full‑stack CRUD application** demonstrating modern **CI/CD practices** with automated testing, Docker containerization, and GitLab CI/CD pipeline integration. Built with **Node.js + Express** backend and vanilla HTML/CSS/JS frontend.

## 🔄 CI/CD Features

This project showcases a complete **Continuous Integration and Continuous Deployment** workflow:

* 🧪 **Automated Testing** - Jest test suite runs on every commit via GitLab CI
* 🐳 **Docker Containerization** - Production-ready Docker image with Alpine Linux for minimal footprint
* 🚀 **Automated Build & Deploy** - GitLab CI/CD pipeline builds and pushes Docker images to container registry
* ✅ **Quality Assurance** - Automated test execution in CI pipeline
* 📦 **Container Registry Integration** - Automated image versioning and tagging
* 🔍 **Pipeline Visibility** - Full traceability of builds, tests, and deployments

The application itself provides a simple book management system with RESTful API endpoints for CRUD operations, but the primary focus is demonstrating **DevOps best practices** and **CI/CD implementation**.

## 🚀 Application Features

While the focus is on CI/CD, the application provides:

### Backend API

* RESTful API endpoints (`POST`, `GET`, `PUT`, `DELETE`)
* File‑based JSON storage (no database required)
* Request logging middleware
* Input validation middleware
* Health check endpoint (`/health`)
* Serves static frontend from `/public`

### Frontend

* Pure JavaScript (no frameworks)
* Dynamic book list rendering
* Create, Edit, Delete functionality
* Responsive design

---

## 📂 Project Structure

```
Book-Store-API/
├── src/
│   ├── app.js
│   ├── config/
│   │   └── index.js
│   ├── controllers/
│   │   └── bookController.js
│   ├── middlewares/
│   │   ├── logger.js
│   │   └── validationBook.js
│   ├── routes/
│   │   └── bookRoutes.js
│   └── services/
│       └── bookService.js
├── tests/
│   ├── logger.test.js
│   └── validationBook.test.js
├── data/
│   └── books.json
├── public/
│   ├── index.html
│   ├── script.js
│   └── style.css
├── server.js
├── Dockerfile
├── .dockerignore
├── jest.config.js
├── package.json
├── package-lock.json
└── LICENSE
```

---

## 🖥️ Installation

### 1. Clone the repository

```bash
git clone <repo-url>
cd project
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the server

```bash
npm start
```

Or directly:
```bash
node server.js
```

The server starts at:

```
http://localhost:3000
```

Frontend is served automatically from `/public`.

### 4. Run with Docker

```bash
# Build the image
docker build -t book-store-api .

# Run the container
docker run -p 3000:3000 book-store-api
```

---

## 🔄 CI/CD Pipeline

This project uses **GitLab CI/CD** for automated testing, building, and deployment. The pipeline configuration is defined in `.gitlab-ci.yml`.

### Pipeline Stages

1. **Test Stage** (`run_tests`)
   - Runs on every commit and merge request
   - Executes Jest test suite
   - Validates code quality and functionality
   - Uses Node.js 25 Alpine image for fast execution

2. **Build Stage** (`build_app`)
   - Builds Docker image from `Dockerfile`
   - Tags image with version (currently `1.0`)
   - Pushes to container registry
   - Uses Docker-in-Docker (DinD) service

### Required CI/CD Variables

Configure these in GitLab CI/CD settings:

- `REGISTRY_USER` - Container registry username
- `REGISTRY_PASS` - Container registry password

### Pipeline Workflow

1. **Code Push** → Triggers pipeline
2. **Run Tests** → Executes Jest test suite (`run_tests` job)
3. **Build & Push** → Builds Docker image and pushes to registry (`build_app` job)

The pipeline ensures code quality through automated testing and produces deployable Docker images automatically.

### Running Tests Locally

Before pushing, ensure tests pass:

```bash
npm test
```

### Viewing Pipeline Status

- Check pipeline status in GitLab → CI/CD → Pipelines
- View test results and build logs in each job
- Monitor Docker image push to registry

---

## 🧩 API Endpoints

### **POST /books** — Add a book

```json
{
  "title": "Book Title",
  "author": "Author Name",
  "year": 2024
}
```

### **GET /books** — Get all books

Returns an array of books.

### **GET /books/:id** — Get book by ID

### **PUT /books** — Update a book

```json
{
  "id": "uuid",
  "title": "New Title",
  "author": "New Author",
  "year": 2023
}
```

### **DELETE /books/:id** — Delete a book

---

## 🗃️ Data Format

Each book object stored in `data/books.json` looks like:

```json
{
  "id": "uuid",
  "title": "The Book Title",
  "author": "Author Name",
  "year": 2024
}
```

---

## 🧱 Middlewares

### **logger.js**

Logs each request (method + URL + timestamp).

### **validationBook.js**

Ensures that incoming book data contains:

* `title` (string)
* `author` (string)
* `year` (number)

---

## 🎨 Frontend Overview

The UI includes:

* Form to create/update books
* List of all books
* Edit/Delete buttons
* Clean responsive styling

No external libraries are used.

---

## 📜 License

This project uses the MIT license (see `LICENSE` file).

---

## 🙌 Contribution

Feel free to fork and improve the project!

---

## 💡 Future Ideas

* Replace JSON file with MongoDB
* Add search & filtering
* Add pagination
* Add user authentication

---

**Made with Node.js, Express**
