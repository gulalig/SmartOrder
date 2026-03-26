import pkg from "passport-jwt";
const { Strategy: JwtStrategy, ExtractJwt } = pkg;

import keys from "../config/keys.js";
import User from "../models/User.js";

const options = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: keys.jwt,
};

const configurePassport = (passport) => {
  passport.use(
    new JwtStrategy(options, async (payload, done) => {
      try {
        const user = await User.findById(payload.userId).select("email id");
        if (user) return done(null, user);
        return done(null, false);
      } catch (e) {
        return done(e, false);
      }
    }),
  );
};

export default configurePassport;
