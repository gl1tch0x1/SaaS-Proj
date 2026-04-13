import "dotenv/config";

import app from "./app.js";
import { initFirebaseAdmin } from "./config/firebaseAdmin.js";

const port = Number(process.env.PORT || 4000);

initFirebaseAdmin();

app.listen(port, () => {
  console.log(`SOLTECH API running on http://localhost:${port}`);
});
