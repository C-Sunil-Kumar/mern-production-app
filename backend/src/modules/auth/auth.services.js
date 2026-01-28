import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from './auth.model.js';
import { env } from '../../config/env.js';

const generateToken = (user) => {
    return jwt.sign(
        { id: user._Id, role: user.role },//payload
        env.jwtSecret, //secret
        { expiresIn: '1d' }// option
    );
};

export const registerUser = async (data) => {
    const existingUser = await User.findOne({ email: data.email })
    if (existingUser) {
        throw new Error('User already registered')
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await User.create({
        ...data,
        password: hashedPassword
    })

    return user;
}

export const loginUser = async ({ email, password }) => {
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
        throw new Error('Invalid Email')
    }
    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
        throw new Error('Invalid Password')
    }
    const token = generateToken(user);
    return { user, token }
}

//logout can  be directly added to controller since it doent need any validations or db access