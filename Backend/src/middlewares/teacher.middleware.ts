import { Request, Response, NextFunction } from "express";

const teacherMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const secret = req.headers["x-teacher-secret"];

  if (secret !== process.env.TEACHER_SECRET) {
    return res.status(403).json({
      message: "Teacher access only"
    });
  }

  next();
};

export default teacherMiddleware;
