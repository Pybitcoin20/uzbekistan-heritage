const { list } = require("../services/tipService");

async function listHandler(req, res, next) {
  try {
    const data = await list();
    res.json(data);
  } catch (err) {
    next(err);
  }
}

module.exports = { listHandler };
