import { Router } from "express";
import Staff from "../models/Staff.js";

const router = Router();

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function buildQuery(params) {
  const query = {};

  if (params.department) {
    query.department = new RegExp(`^${escapeRegex(params.department.trim())}$`, "i");
  }

  if (params.role) {
    query.role = new RegExp(`^${escapeRegex(params.role.trim())}$`, "i");
  }

  if (params.hireDateFrom || params.hireDateTo) {
    query.hireDate = {};

    if (params.hireDateFrom) {
      query.hireDate.$gte = new Date(params.hireDateFrom);
    }

    if (params.hireDateTo) {
      const endDate = new Date(params.hireDateTo);
      endDate.setHours(23, 59, 59, 999);
      query.hireDate.$lte = endDate;
    }
  }

  if (params.search) {
    const pattern = new RegExp(escapeRegex(params.search.trim()), "i");
    query.$or = [
      { firstName: pattern },
      { lastName: pattern },
      { email: pattern },
      { employeeId: pattern },
      { department: pattern },
      { role: pattern },
    ];
  }

  return query;
}

function normalizeStaffPayload(payload) {
  return {
    employeeId: payload.employeeId?.trim().toUpperCase(),
    firstName: payload.firstName?.trim(),
    lastName: payload.lastName?.trim(),
    email: payload.email?.trim().toLowerCase(),
    phone: payload.phone?.trim(),
    department: payload.department?.trim(),
    role: payload.role?.trim(),
    employmentType: payload.employmentType?.trim() || "Full-time",
    status: payload.status?.trim() || "Active",
    shift: payload.shift?.trim() || "Day",
    hireDate: payload.hireDate ? new Date(payload.hireDate) : undefined,
    notes: payload.notes?.trim() || "",
  };
}

function validateStaffPayload(payload) {
  const requiredFields = [
    "employeeId",
    "firstName",
    "lastName",
    "email",
    "department",
    "role",
    "hireDate",
  ];

  const missingFields = requiredFields.filter((field) => !payload[field]);
  if (missingFields.length > 0) {
    return `Missing required fields: ${missingFields.join(", ")}.`;
  }

  if (Number.isNaN(payload.hireDate?.getTime())) {
    return "Hire date must be a valid date.";
  }

  return null;
}

function handleDatabaseError(error, res, next) {
  if (error?.name === "CastError") {
    return res.status(400).json({
      message: "Invalid staff record identifier.",
    });
  }

  if (error?.name === "ValidationError") {
    return res.status(400).json({
      message: Object.values(error.errors)
        .map((detail) => detail.message)
        .join(" "),
    });
  }

  if (error?.code === 11000) {
    const duplicateField = Object.keys(error.keyPattern || {})[0] || "field";
    return res.status(409).json({
      message: `A staff member with that ${duplicateField} already exists.`,
    });
  }

  return next(error);
}

router.get("/", async (req, res, next) => {
  try {
    const query = buildQuery(req.query);
    const staff = await Staff.find(query).sort({ hireDate: -1, createdAt: -1 });

    return res.json({
      staff,
      count: staff.length,
      filters: req.query,
    });
  } catch (error) {
    return handleDatabaseError(error, res, next);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const staffMember = await Staff.findById(req.params.id);
    if (!staffMember) {
      return res.status(404).json({
        message: "Staff record not found.",
      });
    }

    return res.json(staffMember);
  } catch (error) {
    return handleDatabaseError(error, res, next);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const payload = normalizeStaffPayload(req.body);
    const validationError = validateStaffPayload(payload);

    if (validationError) {
      return res.status(400).json({
        message: validationError,
      });
    }

    const staffMember = await Staff.create(payload);

    return res.status(201).json({
      message: "Staff member created successfully.",
      staffMember,
    });
  } catch (error) {
    return handleDatabaseError(error, res, next);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    const payload = normalizeStaffPayload(req.body);
    const validationError = validateStaffPayload(payload);

    if (validationError) {
      return res.status(400).json({
        message: validationError,
      });
    }

    const staffMember = await Staff.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });

    if (!staffMember) {
      return res.status(404).json({
        message: "Staff record not found.",
      });
    }

    return res.json({
      message: "Staff member updated successfully.",
      staffMember,
    });
  } catch (error) {
    return handleDatabaseError(error, res, next);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const staffMember = await Staff.findByIdAndDelete(req.params.id);
    if (!staffMember) {
      return res.status(404).json({
        message: "Staff record not found.",
      });
    }

    return res.json({
      message: "Staff member removed successfully.",
    });
  } catch (error) {
    return handleDatabaseError(error, res, next);
  }
});

export default router;
