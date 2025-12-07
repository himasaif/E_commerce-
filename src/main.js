
import express from "express";
import controllerHandler from "./utils/router.utils.js";

const bootstrap = async () => {
  const app = express();

  app.use(express.json());

  controllerHandler(app);
 
  const PORT = process.env.PORT ||5000
  app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
};

export default bootstrap;
