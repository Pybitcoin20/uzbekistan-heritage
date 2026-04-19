const { listByLocation, create } = require("../services/reviewService");

async function listHandler(req, res, next) {
  try {
    const data = await listByLocation(req.params.locationId);
    res.json(data);
  } catch (err) {
    next(err);
  }
}

async function createHandler(req, res, next) {
  try {
    const data = await create({
      userId: req.user.id,
      locationId: req.params.locationId,
      rating: req.body.rating,
      comment: req.body.comment
    });
    res.status(201).json(data);
  } catch (err) {
    next(err);
  }
}

module.exports = { listHandler, createHandler };
