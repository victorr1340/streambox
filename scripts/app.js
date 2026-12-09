import { AppController } from "./controllers/appController.js";

const app = new AppController(document.body.dataset.root);
app.start();
