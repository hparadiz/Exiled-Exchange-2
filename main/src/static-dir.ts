import { app } from "electron";
import path from "node:path";

// Packaging puts the renderer beside main.js. A local build keeps them separate.
export const staticDir = app.isPackaged
  ? __dirname
  : path.resolve(
      __dirname,
      process.env.VITE_DEV_SERVER_URL
        ? "../build/icons"
        : "../../renderer/dist",
    );
