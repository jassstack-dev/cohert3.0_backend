import { body, validationResult } from 'express-validator';

const addressValidator = [

    body('fullName')
        .notEmpty()
        .withMessage('Full name is required')
        .bail()
        .isString()
        .withMessage('Full name must be a string')
        .bail()
        .trim(),

    body('phone')
        .notEmpty()
        .withMessage('Phone number is required')
        .bail()
        .matches(/^[6-9]\d{9}$/)
        .withMessage('Invalid phone number'),

    body('addressLine1')
        .notEmpty()
        .withMessage('Address line 1 is required')
        .bail()
        .isString()
        .withMessage('Address line 1 must be a string')
        .bail()
        .trim(),

    body('addressLine2')
        .optional()
        .isString()
        .withMessage('Address line 2 must be a string')
        .bail()
        .trim(),

    body('city')
        .notEmpty()
        .withMessage('City is required')
        .bail()
        .isString()
        .withMessage('City must be a string')
        .bail()
        .trim(),

    body('state')
        .notEmpty()
        .withMessage('State is required')
        .bail()
        .isString()
        .withMessage('State must be a string')
        .bail()
        .trim(),

    body('pincode')
        .notEmpty()
        .withMessage('Pincode is required')
        .bail()
        .matches(/^[1-9]\d{5}$/)
        .withMessage('Invalid pincode'),

    body('addressType')
        .optional()
        .isIn(['home', 'office', 'other'])
        .withMessage('Invalid address type'),

    body('isDefault')
        .optional()
        .isBoolean()
        .withMessage('isDefault must be boolean'),

];

export const validateAddress = (req, res, next) => {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            errors: errors.array()
        });
    }

    next();
};

export default addressValidator;