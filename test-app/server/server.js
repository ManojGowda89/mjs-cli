import { createApp } from "../mjs/server.config.js";
import { connectionToDb } from "./src/db/config.db.js";
import Router from "./src/main.js";


const { app, PORT } = createApp();


app.use(cors());

// Routes
app.use("/api", Router);



// Start server after DB connection
(async () => {
  try {
    await connectionToDb(); // Ensure DB connected
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Failed to connect to the database:", error);
    process.exit(1);
  }
})();
