import express from "express";
import { getPlanets } from "./planets.controller";

const planetsRouter = express.Router();

planetsRouter.get("/planets", getPlanets);

export { planetsRouter };
