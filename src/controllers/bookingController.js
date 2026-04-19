const { create } = require("../services/bookingService");

async function createHandler(req, res, next) {
  try {
    const data = await create({
      userId: req.user.id,
      locationId: req.body.locationId,
      bookingDate: req.body.bookingDate,
      guests: req.body.guests
    });
    res.status(201).json(data);
  } catch (err) {
    next(err);
  }
}

module.exports = { createHandler };
