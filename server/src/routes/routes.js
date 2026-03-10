const express = require('express');
const router = express.Router();

const authRoutes = require('../v1/auth/auth.routes');
const userRoutes = require('../v1/users/user.routes');
const applicationRoutes = require('../v1/application/application.routes');

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/applications', applicationRoutes);

module.exports = router;