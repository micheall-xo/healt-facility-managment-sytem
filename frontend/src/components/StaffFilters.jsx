import { departmentOptions, roleOptions } from "../lib/options.js";

export default function StaffFilters({ filters, onChange, onClear }) {
  return (
    <div>
      <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Record filters</p>
          <h2 className="font-display text-2xl text-slate-900">Find staff fast</h2>
        </div>

        <button
          type="button"
          onClick={onClear}
          className="btn-secondary self-start"
        >
          Clear filters
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <label>
          <span className="label">Search</span>
          <input
            className="field"
            type="text"
            name="search"
            value={filters.search}
            onChange={onChange}
            placeholder="Name, ID, department..."
          />
        </label>

        <label>
          <span className="label">Department</span>
          <input
            className="field"
            list="department-filter-options"
            name="department"
            value={filters.department}
            onChange={onChange}
            placeholder="All departments"
          />
          <datalist id="department-filter-options">
            {departmentOptions.map((department) => (
              <option
                key={department}
                value={department}
              />
            ))}
          </datalist>
        </label>

        <label>
          <span className="label">Role</span>
          <input
            className="field"
            list="role-filter-options"
            name="role"
            value={filters.role}
            onChange={onChange}
            placeholder="All roles"
          />
          <datalist id="role-filter-options">
            {roleOptions.map((role) => (
              <option
                key={role}
                value={role}
              />
            ))}
          </datalist>
        </label>

        <label>
          <span className="label">Hired from</span>
          <input
            className="field"
            type="date"
            name="hireDateFrom"
            value={filters.hireDateFrom}
            onChange={onChange}
          />
        </label>

        <label>
          <span className="label">Hired to</span>
          <input
            className="field"
            type="date"
            name="hireDateTo"
            value={filters.hireDateTo}
            onChange={onChange}
          />
        </label>
      </div>
    </div>
  );
}
