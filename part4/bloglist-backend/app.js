const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const blogsRouter = require("./controllers/blogs");
const usersRouter = require("./controllers/users");
const loginRouter = require("./controllers/login");
const middleware = require("./utils/middleware");
const Blog = require("./models/blog");
const User = require("./models/user");

const app = express();

app.use(cors());
app.use(express.json());
app.use(middleware.requestLogger);
app.use(middleware.tokenExtractor);
app.use(
  morgan("tiny", {
    skip: (request) =>
      request.method === "POST" && request.path === "/api/blogs",
  }),
);

app.get("/health", (request, response) => {
  response.status(200).json({ status: "ok" });
});
app.use("/api/blogs", blogsRouter);
app.use("/api/users", usersRouter);
app.use("/api/login", loginRouter);
if (process.env.NODE_ENV === "test") {
  app.post("/api/testing/reset", async (request, response, next) => {
    try {
      await Blog.deleteMany({});
      await User.deleteMany({});

      response.status(204).end();
    } catch (error) {
      next(error);
    }
  });
}
app.use(middleware.unknownEndpoint);
app.use(middleware.errorHandler);

module.exports = app;
