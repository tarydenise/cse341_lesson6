const { body, validationResult } = require('express-validator');

const contactValidationRules = () => [
  body('firstName').notEmpty().withMessage('First name is required'),
  body('lastName').notEmpty().withMessage('Last name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('favoriteColor').optional().isString(),
  body('birthday').optional().isISO8601().toDate()
];

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();

  const extratedErrors = errors.array().map((err) => ({ [err.param]: err.msg }));
  return res.status(422).json({ errors: extratedErrors });
};

module.exports = { contactValidationRules, validate };
