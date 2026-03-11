import { Router } from "express";
import User from "../models/User.js";

const router = Router();

function buildSessionUser(user) {
  return {
    id: user._id.toString(),
    username: user.username,
    name: user.name,
    role: user.role,
  };
}

function regenerateSession(req) {
  return new Promise((resolve, reject) => {
    req.session.regenerate((error) => {
      if (error) {
        reject(error);
        return;
      }

      resolve();
    });
  });
}

function saveSession(req) {
  return new Promise((resolve, reject) => {
    req.session.save((error) => {
      if (error) {
        reject(error);
        return;
      }

      resolve();
    });
  });
}

function destroySession(req) {
  return new Promise((resolve, reject) => {
    req.session.destroy((error) => {
      if (error) {
        reject(error);
        return;
      }

      resolve();
    });
  });
}

router.post("/login", async (req, res, next) => {
  try {
    const username = req.body.username?.trim().toLowerCase();
    const password = req.body.password;

    if (!username || !password) {
      return res.status(400).json({
        message: "Username and password are required.",
      });
    }

    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({
        message: "Invalid username or password.",
      });
    }

    const passwordMatches = await user.verifyPassword(password);
    if (!passwordMatches) {
      return res.status(401).json({
        message: "Invalid username or password.",
      });
    }

    await regenerateSession(req);

    req.session.userId = user._id.toString();
    req.session.user = buildSessionUser(user);

    await saveSession(req);

    return res.json({
      message: "Login successful.",
      user: req.session.user,
    });
  } catch (error) {
    return next(error);
  }
});

router.get("/session", (req, res) => {
  if (!req.session?.userId || !req.session?.user) {
    return res.status(401).json({
      authenticated: false,
    });
  }

  return res.json({
    authenticated: true,
    user: req.session.user,
  });
});

router.post("/logout", async (req, res, next) => {
  try {
    await destroySession(req);
    res.clearCookie("connect.sid");

    return res.json({
      message: "Logged out successfully.",
    });
  } catch (error) {
    return next(error);
  }
});

export default router;
