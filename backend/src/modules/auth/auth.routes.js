import express from 'express'
import { register, login, logout } from './auth.controller.js'
import { authMiddleware } from '../../middlewares/auth.middleware.js'
import { authorizeRoles } from '../../middlewares/role.middlewares.js'

const router = express.Router();

router.post('/register', register);
router.post('/login', login)
router.get('/logout', authMiddleware, logout)
router.get('/admin', authMiddleware, authorizeRoles('admin'), (req, res) => {
    res.json({ message: 'Admin access granted' })
})



export default router;