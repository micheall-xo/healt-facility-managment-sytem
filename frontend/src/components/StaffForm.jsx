import {
  departmentOptions,
  employmentTypes,
  roleOptions,
  shiftOptions,
  staffStatuses,
} from "../lib/options.js";

export default function StaffForm({ form, isEditing, isSaving, onChange, onSubmit, onReset }) {
  return (
    <form onSubmit={onSubmit}>
      <div className="mb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
          {isEditing ? "Update record" : "Register staff"}
        </p>
        <h2 className="font-display text-2xl text-slate-900">
          {isEditing ? "Edit employee details" : "Add a new hospital employee"}
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Capture staff identity, assignment, and hiring information for hospital operations.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label>
          <span className="label">Employee ID</span>
          <input
            className="field"
            type="text"
            name="employeeId"
            value={form.employeeId}
            onChange={onChange}
            placeholder="SLH-2026-001"
            required
          />
        </label>

        <label>
          <span className="label">Department</span>
          <input
            className="field"
            list="department-form-options"
            name="department"
            value={form.department}
            onChange={onChange}
            placeholder="Maternity"
            required
          />
          <datalist id="department-form-options">
            {departmentOptions.map((department) => (
              <option
                key={department}
                value={department}
              />
            ))}
          </datalist>
        </label>

        <label>
          <span className="label">First name</span>
          <input
            className="field"
            type="text"
            name="firstName"
            value={form.firstName}
            onChange={onChange}
            required
          />
        </label>

        <label>
          <span className="label">Last name</span>
          <input
            className="field"
            type="text"
            name="lastName"
            value={form.lastName}
            onChange={onChange}
            required
          />
        </label>

        <label>
          <span className="label">Email address</span>
          <input
            className="field"
            type="email"
            name="email"
            value={form.email}
            onChange={onChange}
            required
          />
        </label>

        <label>
          <span className="label">Phone number</span>
          <input
            className="field"
            type="text"
            name="phone"
            value={form.phone}
            onChange={onChange}
          />
        </label>

        <label>
          <span className="label">Role</span>
          <input
            className="field"
            list="role-form-options"
            name="role"
            value={form.role}
            onChange={onChange}
            placeholder="Midwife"
            required
          />
          <datalist id="role-form-options">
            {roleOptions.map((role) => (
              <option
                key={role}
                value={role}
              />
            ))}
          </datalist>
        </label>

        <label>
          <span className="label">Hire date</span>
          <input
            className="field"
            type="date"
            name="hireDate"
            value={form.hireDate}
            onChange={onChange}
            required
          />
        </label>

        <label>
          <span className="label">Employment type</span>
          <select
            className="field"
            name="employmentType"
            value={form.employmentType}
            onChange={onChange}
          >
            {employmentTypes.map((type) => (
              <option
                key={type}
                value={type}
              >
                {type}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span className="label">Shift</span>
          <select
            className="field"
            name="shift"
            value={form.shift}
            onChange={onChange}
          >
            {shiftOptions.map((shift) => (
              <option
                key={shift}
                value={shift}
              >
                {shift}
              </option>
            ))}
          </select>
        </label>

        <label className="md:col-span-2">
          <span className="label">Status</span>
          <div className="grid gap-3 sm:grid-cols-3">
            {staffStatuses.map((status) => (
              <label
                key={status}
                className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-sm transition ${
                  form.status === status
                    ? "border-violet-700 bg-violet-50 text-violet-800"
                    : "border-slate-200 bg-white text-slate-600"
                }`}
              >
                <span>{status}</span>
                <input
                  type="radio"
                  name="status"
                  value={status}
                  checked={form.status === status}
                  onChange={onChange}
                  className="h-4 w-4 accent-violet-700"
                />
              </label>
            ))}
          </div>
        </label>

        <label className="md:col-span-2">
          <span className="label">Notes</span>
          <textarea
            className="field min-h-28 resize-y"
            name="notes"
            value={form.notes}
            onChange={onChange}
            placeholder="Clinical unit, special certification, or staffing note..."
          />
        </label>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={isSaving}
          className="btn-primary sm:min-w-40"
        >
          {isSaving ? "Saving..." : isEditing ? "Update record" : "Save employee"}
        </button>
        <button
          type="button"
          onClick={onReset}
          className="btn-secondary sm:min-w-40"
        >
          {isEditing ? "Cancel edit" : "Reset form"}
        </button>
      </div>
    </form>
  );
}
