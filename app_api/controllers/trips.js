// JavaScript source code
const Trip = require('../models/travlr');

/**
 * GET /api/trips
 * Return every trip.
 */
const tripsList = async (req, res) => {
  try {
    const trips = await Trip.find({});

    return res.status(200).json(trips);
  } catch (err) {
    console.error('Error retrieving trips:', err);

    return res.status(500).json({
      message: 'Unable to retrieve trips.',
      error: err.message
    });
  }
};

/**
 * GET /api/trips/:tripCode
 * Return one trip identified by its code.
 */
const tripsFindByCode = async (req, res) => {
  const { tripCode } = req.params;

  if (!tripCode) {
    return res.status(400).json({
      message: 'Trip code is required.'
    });
  }

  try {
    const trip = await Trip.findOne({ code: tripCode });

    if (!trip) {
      return res.status(404).json({
        message: `Trip with code ${tripCode} was not found.`
      });
    }

    return res.status(200).json(trip);
  } catch (err) {
    console.error(`Error retrieving trip ${tripCode}:`, err);

    return res.status(500).json({
      message: 'Unable to retrieve the requested trip.',
      error: err.message
    });
  }
};

module.exports = {
  tripsList,
  tripsFindByCode
};