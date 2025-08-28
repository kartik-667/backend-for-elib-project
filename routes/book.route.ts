import { Router } from "express";

const bookRouter=Router()


bookRouter.post('/register',registerBook)

export default bookRouter