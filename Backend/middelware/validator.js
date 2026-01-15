export const validator = {

  validateRegister: (req, res, next) => {
    const { name, email, password } = req.body;

    if (!name?.trim() || !email?.trim() || !password?.trim()) {
      const err = new Error('All fields required');
      err.statusCode = 400;
      return next(err);
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      const err = new Error('Invalid email');
      err.statusCode = 400;
      return next(err);
    }

    if (password.length < 6) {
      const err = new Error('Password min 6 chars');
      err.statusCode = 400;
      return next(err);
    }

    next();
  },

  validateLogin: (req, res, next) => {
    const { email, password } = req.body;

    if (!email?.trim() || !password?.trim()) {
      const err = new Error('Email & password required');
      err.statusCode = 400;
      return next(err);
    }

    next();
  },

  validateFields: (fields) => (req, res, next) => {
    for (const field of fields) {
      if (!req.body[field] || req.body[field].toString().trim() === '') {
        const err = new Error(`${field} required`);
        err.statusCode = 400;
        return next(err);
      }
    }
    next();
  }
};
