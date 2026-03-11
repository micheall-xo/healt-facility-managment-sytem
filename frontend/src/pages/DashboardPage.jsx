import { startTransition, useDeferredValue, useEffect, useState } from "react";
import AppShell from "../components/AppShell.jsx";
import MetricCard from "../components/MetricCard.jsx";
import StaffFilters from "../components/StaffFilters.jsx";
import StaffForm from "../components/StaffForm.jsx";
import StaffTable from "../components/StaffTable.jsx";
import api, { getErrorMessage } from "../lib/api.js";
import { createEmptyStaffForm, defaultFilters } from "../lib/options.js";

function formatEditingPayload(member) {
  return {
    employeeId: member.employeeId || "",
    firstName: member.firstName || "",
    lastName: member.lastName || "",
    email: member.email || "",
    phone: member.phone || "",
    department: member.department || "",
    role: member.role || "",
    employmentType: member.employmentType || "Full-time",
    status: member.status || "Active",
    shift: member.shift || "Day",
    hireDate: member.hireDate ? member.hireDate.split("T")[0] : "",
    notes: member.notes || "",
  };
}

export default function DashboardPage() {
  const [staff, setStaff] = useState([]);
  const [filters, setFilters] = useState({ ...defaultFilters });
  const [form, setForm] = useState(createEmptyStaffForm());
  const [editingId, setEditingId] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const deferredSearch = useDeferredValue(filters.search);

  async function loadStaff(signal) {
    setIsLoading(true);
    setError("");

    try {
      const { data } = await api.get("/staff", {
        params: {
          search: deferredSearch,
          department: filters.department,
          role: filters.role,
          hireDateFrom: filters.hireDateFrom,
          hireDateTo: filters.hireDateTo,
        },
        signal,
      });

      startTransition(() => {
        setStaff(data.staff);
      });
    } catch (requestError) {
      if (requestError.code !== "ERR_CANCELED") {
        setError(getErrorMessage(requestError, "Unable to load staff records."));
      }
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    const controller = new AbortController();

    async function runLoad() {
      await loadStaff(controller.signal);
    }

    runLoad();

    return () => {
      controller.abort();
    };
  }, [filters.department, filters.role, filters.hireDateFrom, filters.hireDateTo, deferredSearch]);

  function handleFormChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function handleFilterChange(event) {
    const { name, value } = event.target;

    setFilters((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function handleResetForm() {
    setEditingId("");
    setForm(createEmptyStaffForm());
  }

  function handleClearFilters() {
    setFilters({ ...defaultFilters });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSaving(true);
    setError("");
    setNotice("");

    try {
      if (editingId) {
        await api.put(`/staff/${editingId}`, form);
        setNotice("Staff record updated successfully.");
      } else {
        await api.post("/staff", form);
        setNotice("Staff record created successfully.");
      }

      handleResetForm();
      await loadStaff();
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Unable to save staff record."));
    } finally {
      setIsSaving(false);
    }
  }

  function handleEdit(member) {
    setEditingId(member.id);
    setForm(formatEditingPayload(member));
    setNotice("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(member) {
    const confirmed = window.confirm(`Remove ${member.fullName} from the employee register?`);
    if (!confirmed) {
      return;
    }

    setError("");
    setNotice("");

    try {
      await api.delete(`/staff/${member.id}`);
      if (editingId === member.id) {
        handleResetForm();
      }

      setNotice("Staff record removed successfully.");
      await loadStaff();
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Unable to remove staff record."));
    }
  }

  const activeStaff = staff.filter((member) => member.status === "Active").length;
  const departmentsCovered = new Set(staff.map((member) => member.department)).size;
  const currentYear = new Date().getFullYear();
  const hiredThisYear = staff.filter(
    (member) => new Date(member.hireDate).getFullYear() === currentYear
  ).length;

  return (
    <AppShell
      title="Employee Management System"
      subtitle="Responsive workforce administration for St Luke Hospital, covering recruitment records, departmental visibility, and secure session-controlled access."
    >
      <section className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Visible staff" value={staff.length} accent="strong" />
        <MetricCard label="Active staff" value={activeStaff} accent="soft" />
        <MetricCard label="Departments" value={departmentsCovered} accent="strong" />
        <MetricCard label="Hired this year" value={hiredThisYear} accent="soft" />
      </section>

      <section className="panel mb-6 px-6 py-6">
        <StaffFilters
          filters={filters}
          onChange={handleFilterChange}
          onClear={handleClearFilters}
        />
      </section>

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.35fr]">
        <section className="panel px-6 py-6">
          <StaffForm
            form={form}
            isEditing={Boolean(editingId)}
            isSaving={isSaving}
            onChange={handleFormChange}
            onSubmit={handleSubmit}
            onReset={handleResetForm}
          />
        </section>

        <section className="panel px-6 py-6">
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Staff directory</p>
              <h2 className="font-display text-2xl text-slate-900">Hospital workforce records</h2>
            </div>
            <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-600">
              {staff.length} result{staff.length === 1 ? "" : "s"}
            </div>
          </div>

          {error ? (
            <div className="mb-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          ) : null}

          {notice ? (
            <div className="mb-4 rounded-2xl border border-violet-200 bg-violet-50 px-4 py-3 text-sm text-violet-800">
              {notice}
            </div>
          ) : null}

          <StaffTable
            staff={staff}
            isLoading={isLoading}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </section>
      </div>
    </AppShell>
  );
}
