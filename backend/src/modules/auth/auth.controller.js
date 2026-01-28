import { registerUser, loginUser } from "./auth.services.js";
import { registerSchema, loginSchema } from "./auth.validations.js";
import { env } from '../../config/env.js';

export const register = async (req, res, next) => {
    try {
        const { error } = registerSchema.validate(req.body);
        if (error) {
            return res.status(401).json({ message: error.message })
        }
        const user = await registerUser(req.body);
        res.status(201).json({
            message: 'user registered successfully',
            user: {
                id: user._id,
                email: user.email,
                role: user.role
            }
        })
    } catch (err) {
        next(err)
    }
};

export const login = async (req, res, next) => {


    try {
        const { error } = loginSchema.validate(req.body);
        if (error) return res.status(401).json({ message: 'error.message' });

        const { user, token } = await loginUser(req.body);

        res.cookie('token', token, {
            httpOnly: true,
            secure: env.nodeEnv === 'production',
            sameSite: 'strict'
        })

        res.status(201).json({
            message: 'user logged in successfully',
            user: { id: user._id, email: user.email, role: user.role }
        });
    } catch (err) {
        next(err);
    }
};

export const logout = (req, res) => {
    res.clearCookie('token', {
        httpOnly: true,
        secure: env.nodeEnv === 'production',
        sameSite: 'strict'
    });
    res.status(200).json({ message: 'logged out successfully' })
};