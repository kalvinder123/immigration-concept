// services/authService.ts
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api/v1", // Replace with your VITE_API_URL
});

export const loginApi = async (payload: any) => {
  // This sends { email, password } to your backend
  const response = await api.post("/auth/login", payload);
  return response.data; // Should return { token: "..." }
};--- a/server/src/server.js
+++ b/server/src/server.js
@@
-const dotenv = require("dotenv");
-
-dotenv.config();
-
-// …
-
-const app = express();
-…                       // existing minimal code
-
-const PORT = process.env.PORT || 5000;
-app.listen(PORT, () => console.log(`API running on port ${PORT}`));
+const dotenv = require("dotenv");
+dotenv.config();
+
+// import the configured express instance (routes, middleware, etc.)
+const app = require("./app");
+
+const PORT = process.env.PORT || 5000;
+app.listen(PORT, () => console.log(`API running on port ${PORT}`));