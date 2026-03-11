export const departmentOptions = [
  "Administration",
  "Emergency",
  "Finance",
  "Human Resources",
  "Laboratory",
  "Maternity",
  "Nursing",
  "Outpatient",
  "Pediatrics",
  "Pharmacy",
  "Surgery",
];

export const roleOptions = [
  "Accountant",
  "Administrator",
  "Clinical Officer",
  "Doctor",
  "Human Resources Officer",
  "Lab Technician",
  "Midwife",
  "Nurse",
  "Pharmacist",
  "Receptionist",
  "Support Staff",
  "Surgeon",
];

export const employmentTypes = ["Full-time", "Part-time", "Contract", "Locum"];
export const staffStatuses = ["Active", "On Leave", "Inactive"];
export const shiftOptions = ["Day", "Night", "Rotating"];

export function createEmptyStaffForm() {
  return {
    employeeId: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    department: "",
    role: "",
    employmentType: "Full-time",
    status: "Active",
    shift: "Day",
    hireDate: new Date().toISOString().split("T")[0],
    notes: "",
  };
}

export const defaultFilters = {
  search: "",
  department: "",
  role: "",
  hireDateFrom: "",
  hireDateTo: "",
};
