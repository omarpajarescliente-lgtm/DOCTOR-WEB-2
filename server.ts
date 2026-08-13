import app from "./api/index";
import path from "path";
import express from "express";
import { createServer as createViteServer } from "vite";

const PORT = 3000;

async function startServer() {
  // Always serve public directory (including /images) directly
  const publicPath = path.join(process.cwd(), "public");
  app.use(express.static(publicPath));
  app.use("/images", express.static(path.join(publicPath, "images")));

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Servidor del Dr. Omar Pajares corriendo en http://localhost:${PORT}`);
  });
}

if (!process.env.VERCEL) {
  startServer();
}

export default app;
