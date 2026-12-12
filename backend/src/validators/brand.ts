import { body, query } from "express-validator"

export const createBrandValidator = [
  body("name")
    .isString().withMessage("name must be a string").bail()
    .trim()
    .notEmpty().withMessage("name is required")
    .custom((value: string) => Array.from(value).length <= 255)
    .withMessage("name must be at most 255 characters"),
  body("description")
    .isString().withMessage("description must be a string").bail()
    .trim()
    .notEmpty().withMessage("description is required"),
]

export const brandPaginationValidator = [
  query("page").optional()
    .isString().withMessage("page must be a single value").bail()
    .isInt({ min: 1, max: Number.MAX_SAFE_INTEGER }).withMessage("page must be a positive integer"),
  query("limit").optional()
    .isString().withMessage("limit must be a single value").bail()
    .isInt({ min: 1, max: Number.MAX_SAFE_INTEGER }).withMessage("limit must be a positive integer"),
]
