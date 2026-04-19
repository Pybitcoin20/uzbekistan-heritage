const { list } = require("../services/plovService");

async function listHandler(req, res, next) {
  try {
    const data = await list({ region: req.query.region, time: req.query.time });
    res.json(data);
  } catch (err) {
    next(err);
  }
}

module.exports = { listHandler };
