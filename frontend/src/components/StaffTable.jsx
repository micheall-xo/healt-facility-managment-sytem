function formatDate(value) {
  return new Intl.DateTimeFormat("en-GB", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(value));
}

function statusClass(status) {
  if (status === "Active") {
    return "bg-violet-50 text-violet-700";
  }

  if (status === "On Leave") {
    return "bg-violet-100 text-violet-700";
  }

  return "bg-slate-100 text-slate-600";
}

export default function StaffTable({ staff, isLoading, onEdit, onDelete }) {
  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="h-24 animate-pulse rounded-3xl bg-slate-100"
          />
        ))}
      </div>
    );
  }

  if (staff.length === 0) {
    return (
      <div className="rounded-[2rem] border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
        <h3 className="font-display text-2xl text-slate-900">No staff records found</h3>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Adjust the current filters or register a new employee to populate the hospital roster.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:hidden">
        {staff.map((member) => (
          <article
            key={member.id}
            className="rounded-[2rem] border border-slate-200 bg-white p-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-display text-2xl text-slate-900">{member.fullName}</p>
                <p className="mt-1 text-sm text-slate-500">
                  {member.employeeId} · {member.department}
                </p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClass(member.status)}`}>
                {member.status}
              </span>
            </div>

            <div className="mt-4 space-y-2 text-sm text-slate-600">
              <p>Role: {member.role}</p>
              <p>Email: {member.email}</p>
              <p>Hire date: {formatDate(member.hireDate)}</p>
            </div>

            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => onEdit(member)}
                className="btn-secondary flex-1"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => onDelete(member)}
                className="flex-1 rounded-2xl border border-violet-200 bg-violet-50 px-5 py-3 text-sm font-semibold text-violet-700 transition hover:bg-violet-100"
              >
                Remove
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="hidden overflow-x-auto md:block">
        <table className="min-w-full border-separate border-spacing-y-3">
          <thead>
            <tr className="text-left text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
              <th className="px-4">Employee</th>
              <th className="px-4">Role</th>
              <th className="px-4">Department</th>
              <th className="px-4">Hire date</th>
              <th className="px-4">Status</th>
              <th className="px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {staff.map((member) => (
              <tr
                key={member.id}
                className="rounded-3xl bg-white shadow-sm"
              >
                <td className="rounded-l-3xl px-4 py-4">
                  <p className="font-semibold text-slate-900">{member.fullName}</p>
                  <p className="mt-1 text-sm text-slate-500">
                    {member.employeeId} · {member.email}
                  </p>
                </td>
                <td className="px-4 py-4 text-sm text-slate-600">{member.role}</td>
                <td className="px-4 py-4 text-sm text-slate-600">{member.department}</td>
                <td className="px-4 py-4 text-sm text-slate-600">{formatDate(member.hireDate)}</td>
                <td className="px-4 py-4">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClass(member.status)}`}>
                    {member.status}
                  </span>
                </td>
                <td className="rounded-r-3xl px-4 py-4">
                  <div className="flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => onEdit(member)}
                      className="btn-secondary px-4 py-2"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(member)}
                      className="rounded-2xl border border-violet-200 bg-violet-50 px-4 py-2 text-sm font-semibold text-violet-700 transition hover:bg-violet-100"
                    >
                      Remove
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
