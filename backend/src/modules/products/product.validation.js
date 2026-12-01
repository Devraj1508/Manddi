
import Joi from "joi";

const productSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),

  category: Joi.string().trim().required(),

  description: Joi.string().trim().min(5).required(),

  price: Joi.number().min(0).required(),

  stock: Joi.number().integer().min(0).required(),

  images: Joi.array().items(Joi.string().uri()).optional(),

  model3D: Joi.string().allow("").optional()
});

export const validateProduct = (req, res, next) => {
  const { error } = productSchema.validate(req.body, {
    abortEarly: false
  });

  if (error) {
    return res.status(400).json({
      success: false,
      message: error.details.map((item) => item.message)
    });
  }

  next();
};
