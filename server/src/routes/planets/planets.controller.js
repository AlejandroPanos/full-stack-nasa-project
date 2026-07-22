import { planets } from "../../models/planets.model.js";

function getPlanets(req, res) {
  try {
    res.status(200).json(planets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export { getPlanets };
