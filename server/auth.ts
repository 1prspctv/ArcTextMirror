import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Express } from "express";
import session from "express-session";
import { storage } from "./storage";
import { z } from "zod";

// Login only requires username and password
const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

// Hardcoded credentials - can be overridden with environment variables
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "admin";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";

// Simple user object for session
interface SimpleUser {
  id: number;
  username: string;
}

declare global {
  namespace Express {
    interface User extends SimpleUser {}
  }
}

export function setupAuth(app: Express) {
  if (!process.env.SESSION_SECRET) {
    throw new Error("SESSION_SECRET environment variable is required");
  }

  const sessionSettings: session.SessionOptions = {
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: storage.sessionStore,
    cookie: {
      secure: process.env.NODE_ENV === "production",
      httpOnly: true,
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
    },
  };

  app.set("trust proxy", 1);
  app.use(session(sessionSettings));
  app.use(passport.initialize());
  app.use(passport.session());

  passport.use(
    new LocalStrategy(async (username, password, done) => {
      // Check against hardcoded credentials
      if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        const user: SimpleUser = { id: 1, username: ADMIN_USERNAME };
        return done(null, user);
      }
      return done(null, false);
    }),
  );

  passport.serializeUser((user, done) => done(null, user.id));
  passport.deserializeUser(async (id: number, done) => {
    // Return the hardcoded user
    const user: SimpleUser = { id: 1, username: ADMIN_USERNAME };
    done(null, user);
  });

  app.post("/api/login", (req, res, next) => {
    try {
      // Validate request body
      const validatedData = loginSchema.parse(req.body);
      
      passport.authenticate("local", (err: any, user: SimpleUser | false) => {
        if (err) return next(err);
        if (!user) return res.status(401).send("Invalid credentials");
        
        req.login(user, (err) => {
          if (err) return next(err);
          res.status(200).json(user);
        });
      })(req, res, next);
    } catch (error) {
      return res.status(400).send("Invalid request data");
    }
  });

  app.post("/api/logout", (req, res, next) => {
    req.logout((err) => {
      if (err) return next(err);
      res.sendStatus(200);
    });
  });

  app.get("/api/user", (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    res.json(req.user);
  });
}
