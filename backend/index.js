// backend/index.js

import app from "./server.js";

const PORT = 5500;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`🔥 Backend running on port ${PORT}`);
});

