import "express";

declare module "express-serve-static-core" {
  interface Request {
    user?: any; // or a stricter type like { id: string; email: string }
  }
}