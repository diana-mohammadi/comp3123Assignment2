import { Router } from "express";
import { body, param, query } from "express-validator";
import { handleValidation } from "../middleware/validate.js";
import {
  getEmployee, addEmployee, getAllEmployees, updateEmployee, deleteEmployee,searchEmployees,
} from "../controllers/employee.controller.js";
import { uploadPic } from "../middleware/upload.js"; 
const router = Router();

// 1. GET all employees (highest priority, no parameters)
router.get("/employees", getAllEmployees);

// 2. POST to add a new employee
router.post(
  "/employees",
  uploadPic.single('profile_picture'), 
  [
    body("first_name").notEmpty(),
    body("last_name").notEmpty(),
    body("email").isEmail(),
    body("position").notEmpty(),
    body("salary").isNumeric(),
    body("date_of_joining").isISO8601().toDate(),
    body("department").notEmpty(),
  ],
  handleValidation,
  addEmployee
);

router.get(
  "/employees/search",
 
  searchEmployees
);

router.get(
  "/employees/:eid",
  //validate
  [param("eid").isMongoId()],
  handleValidation,
  getEmployee
);

// 5. PUT to update a specific employee
router.put(
  "/employees/:eid",
  uploadPic.single('profile_picture'), // if form sends new pic
  [
    param("eid").isMongoId(),
    body("email").optional().isEmail(),
    body("salary").optional().isNumeric(),
    body("date_of_joining").optional().isISO8601().toDate(),
  ],
  handleValidation,
  updateEmployee
);

// 6. DELETE an employee
router.delete(
  "/employees",
  [query("eid").isMongoId()],
  handleValidation,
  deleteEmployee
);

export default router;