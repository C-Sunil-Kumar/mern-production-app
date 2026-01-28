import express from 'express';
import passport from 'passport';
import jwt from 'jsonwebtoken';
import { env } from '../../config/env.js';

const router = express.Router();

router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get('/google/callback',
    passport.authenticate('google', { session: false }),
    (req, res) => {
        const token = jwt.sign(
            { id: req.user._id, role: req.user.role },
            env.jwtSecret,
            { expiresIn: '1d' }
        );

        res.cookie('token', token, {
            httpOnly: true,
            secure: env.nodeEnv === 'production',
            sameSite: 'strict'
        });
        // redirect to frontend
        res.redirect('http://localhost:5173/oauth-success')
    }
)

export default router;