const { getAll, getById, getNearby } = require("../services/locationService");

async function getAllHandler(req, res, next) {
  try {
    const data = await getAll();
    res.json(data);
  } catch (err) {
    next(err);
  }
}

async function getByIdHandler(req, res, next) {
  try {
    const data = await getById(req.params.id);
    res.json(data);
  } catch (err) {
    next(err);
  }
}

async function getNearbyHandler(req, res, next) {
  try {
    const { lat, lng } = req.query;
    const data = await getNearby({ lat: Number(lat), lng: Number(lng) });
    res.json(data);
  } catch (err) {
    next(err);
  }
}

module.exports = { getAllHandler, getByIdHandler, getNearbyHandler };
