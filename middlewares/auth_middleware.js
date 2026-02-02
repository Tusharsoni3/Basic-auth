import {z} from 'zod';

export const registerSchema = z.object({
    name :z.string().min(5,"Name must be of at least 5 characters"),
    email: z.email("Invalid email"),
    password : z.string()
                        .min(8, "Password must be at least 8 characters")
                        .regex(/[A-Z]/, "Must contain one uppercase letter")
                        .regex(/[0-9]/, "Must contain one number"),
})


export const loginSchema = z.object({
    email: z.email("Invalid email"),
    password : z.string(1,"Password is required")
})

export const validate = (schema) => (req, res, next) => {
  try {
    req.body = schema.parse(req.body);
    next();
  } catch (error) {
    return res.status(400).json({
      success: false,
      errors: error.flatten().fieldErrors,
    });
  }
};
