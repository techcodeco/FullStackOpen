# Deployment checklist (Render)

1. Push the `part3/phonebook-backend` project to GitHub.
2. In Render, create a Web Service from the existing repository.
3. Set Root Directory to `part3/phonebook-backend`.
4. Runtime: Node.
5. Build Command: `npm install && npm run build`.
6. Start Command: `npm start`.
7. Set environment variables in the Render dashboard:
   - `NODE_ENV=production`
   - `MONGODB_URI=<your MongoDB Atlas connection string>`
8. Create the service and wait until the deployment reports Live.
9. Test `/api/health`, `/api/persons`, and the root frontend URL.

The MongoDB Atlas network access list must permit connections from the deployment environment. Do not commit credentials. The public URL is assigned by the hosting provider after deployment and must be copied into the root repository README manually.
