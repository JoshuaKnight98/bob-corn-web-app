import { StoreController } from "@controllers/store.controller";
import express from "express";

const storeRouter = express.Router();

storeRouter.get("/getInfoClient/:clientId",  StoreController.getStoreClientInfo);

storeRouter.post("/buyCorn",  StoreController.buyCorn);

export { storeRouter };