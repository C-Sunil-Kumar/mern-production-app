import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import authRoutes from './modules/auth/auth.routes.js';
import { notFound } from './middlewares/notFound.middleware.js';
import { error } from './middlewares/error.middleware.js';
import { env } from './config/env.js'
import uploadRoutes from './routes/upload.routes.js';
import oauthRoutes from './modules/auth/oauth.routes.js';
import session from 'express-session';
import passport from './config/passport.js';

const app = express();

app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use(morgan('dev'));

app.use(
    session({
        secret: env.sessionSecret,
        resave: false,
        saveUninitialized: false,
        cookie: {
            secure: env.nodeEnv === 'production'
        }
    })
)
app.use(passport.initialize());
app.use(passport.session())

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/auth', oauthRoutes);
app.use("/api/v1/upload", uploadRoutes);


app.use(notFound);
app.use(error);

export default app;
