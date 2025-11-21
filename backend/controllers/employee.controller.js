import Employee from "../models/Employee.js";
import mongoose from "mongoose";

async function addEmployee(req, res) {
  try {
    const { first_name, last_name, email, position, salary, date_of_joining, department } = req.body;

    if (!first_name || !last_name || !email || !position || !salary || !date_of_joining || !department) {
      return res.status(400).json({ status: false, message: "All fields are required" });
    }

    const exists = await Employee.findOne({ email });
    if (exists) {
      return res.status(400).json({ status: false, message: "Employee already exists" });
    }

    const picPath = req.file ? `/uploads/${req.file.filename}` : null;

    const emp = await Employee.create({
      first_name,
      last_name,
      email,
      position,
      salary,
      date_of_joining,
      department,
      profile_picture: picPath,
    });

    return res.status(201).json({
      message: "Employee created successfully.",
      employee_id: emp._id.toString(),
    });

  } catch (err) {
    return res.status(500).json({ status: false, message: "Server error" });
  }
}

async function getEmployee(req, res) {
  try {
    const emp = await Employee.findById(req.params.eid).lean();
    if (!emp) {
      return res.status(404).json({ status: false, message: "Employee doesn't exist" });
    }
    return res.status(200).json(emp);
  } catch (err) {
    return res.status(500).json({ status: false, message: "Server error" });
  }
}

async function updateEmployee(req, res) {
  try {
    const { eid } = req.params;
    if (!mongoose.isValidObjectId(eid)) {
      return res.status(400).json({ status: false, message: "Invalid employee id" });
    }

    const {
      first_name,
      last_name,
      email,
      position,
      salary,
      date_of_joining,
      department,
    } = req.body;

    const update = {};

    if (first_name !== undefined) update.first_name = first_name;
    if (last_name !== undefined) update.last_name = last_name;
    if (email !== undefined) update.email = email;
    if (position !== undefined) update.position = position;
    if (salary !== undefined) update.salary = salary;
    if (date_of_joining !== undefined) update.date_of_joining = date_of_joining;
    if (department !== undefined) update.department = department;

    if (req.file) {
      update.profile_picture = `/uploads/${req.file.filename}`;
    }

    const emp = await Employee.findByIdAndUpdate(
      eid,
      { $set: update },
      { new: true, runValidators: true }
    );

    if (!emp) {
      return res.status(404).json({ status: false, message: "Employee not found" });
    }

    return res.status(200).json({ message: "Employee details updated successfully." });

  } catch (err) {
    return res.status(500).json({ status: false, message: "Server error" });
  }
}

async function deleteEmployee(req, res) {
  const { eid } = req.query;
  const emp = await Employee.findByIdAndDelete(eid);
  if (!emp) {
    return res.status(404).json({ status: false, message: "Employee not found" });
  }
  return res.status(204).send();
}

async function getAllEmployees(req, res) {
  const employees = await Employee.find().lean();
  const list = employees.map((e) => ({
    employee_id: e._id.toString(),
    first_name: e.first_name,
    last_name: e.last_name,
    email: e.email,
    position: e.position,
    salary: e.salary,
    date_of_joining: e.date_of_joining,
    department: e.department,
    profile_picture: e.profile_picture,
  }));
  return res.status(200).json(list);
}


async function searchEmployees(req, res) {
  try {
    const { department, position } = req.query;

    const findOptions = {};

    if (department && department.trim() !== "") {
      findOptions.department = { $regex: department.trim(), $options: "i" };
    }

    if (position && position.trim() !== "") {
      findOptions.position = { $regex: position.trim(), $options: "i" };
    }

    const results = await Employee.find(findOptions).lean();

    return res.status(200).json(results);

  } catch (err) {
    return res.status(500).json({ status: false, message: "Server error" });
  }
}

export {
  getAllEmployees,
  getEmployee,
  updateEmployee,
  addEmployee,
  deleteEmployee,
  searchEmployees
};
