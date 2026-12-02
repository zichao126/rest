/* eslint-disable consistent-return */
const express = require('express');
const db = require('../db/connection');

const users = db.get('user');

const router = express.Router();

const byId = (a, b) => Number(a._id) - Number(b._id);

/* Get all users, or the users whose _id is inside the range ?from=..&to=.. */
router.get('/', async (req, res, next) => {
  try {
    const { from, to } = req.query;
    const allUsers = (await users.find({})).sort(byId);

    if (from === undefined && to === undefined) {
      return res.json(allUsers);
    }

    const low = from === undefined ? 0 : Number(from);
    const high = to === undefined ? Infinity : Number(to);

    if (Number.isNaN(low) || Number.isNaN(high)) {
      res.status(400);
      const error = new Error('Query parameters from and to must be numbers');
      return next(error);
    }

    const inRange = allUsers.filter((user) => {
      const id = Number(user._id);
      return id >= low && id <= high;
    });

    res.json(inRange);
  } catch (error) {
    next(error);
  }
});

/* Get all jobs presented in the database */
router.get('/jobs', async (req, res, next) => {
  try {
    const jobs = await users.distinct('job');
    res.json(jobs);
  } catch (error) {
    next(error);
  }
});

/* Get a user with the appropriate username */
router.get('/username/:username', async (req, res, next) => {
  try {
    const { username } = req.params;
    const user = await users.findOne({ username });

    if (!user) {
      res.status(404);
      const error = new Error('User does not exist');
      return next(error);
    }

    res.json(user);
  } catch (error) {
    next(error);
  }
});

/* Get a user with the appropriate _id */
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await users.findOne({ _id: id });

    if (!user) {
      res.status(404);
      const error = new Error('User does not exist');
      return next(error);
    }

    res.json(user);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
