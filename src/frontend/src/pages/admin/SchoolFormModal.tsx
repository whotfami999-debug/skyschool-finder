import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  CertificationType,
  ProgramType,
  useAddSchool,
  useUpdateSchool,
} from "@/hooks/useAdminMutations";
import type { CreateSchoolInput, School } from "@/hooks/useAdminMutations";
import { cn } from "@/lib/utils";
import { Loader2, Minus, Plus, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface ProgramRow {
  id: string;
  programType: ProgramType;
  durationWeeks: string;
  costUsd: string;
}

interface FormState {
  name: string;
  country: string;
  foundedYear: string;
  certification: CertificationType;
  fleetSize: string;
  aircraftTypes: string[];
  programs: ProgramRow[];
  contactEmail: string;
  contactPhone: string;
  efficiencyRating: string;
  reviewHighlights: string[];
  financingAvailable: boolean;
  financingDescription: string;
}

function defaultForm(): FormState {
  return {
    name: "",
    country: "",
    foundedYear: new Date().getFullYear().toString(),
    certification: CertificationType.FAA,
    fleetSize: "",
    aircraftTypes: [""],
    programs: [
      {
        id: "prog-1",
        programType: ProgramType.PPL,
        durationWeeks: "",
        costUsd: "",
      },
    ],
    contactEmail: "",
    contactPhone: "",
    efficiencyRating: "4",
    reviewHighlights: [""],
    financingAvailable: false,
    financingDescription: "",
  };
}

function schoolToForm(school: School): FormState {
  return {
    name: school.name,
    country: school.country,
    foundedYear: String(school.foundedYear),
    certification: school.certification as CertificationType,
    fleetSize: String(school.fleetSize),
    aircraftTypes:
      school.aircraftTypes.length > 0 ? school.aircraftTypes : [""],
    programs:
      school.programs.length > 0
        ? school.programs.map((p, i) => ({
            id: `prog-existing-${i}`,
            programType: p.programType as ProgramType,
            durationWeeks: String(p.durationWeeks),
            costUsd: String(p.costUsd),
          }))
        : [
            {
              id: "prog-1",
              programType: ProgramType.PPL,
              durationWeeks: "",
              costUsd: "",
            },
          ],
    contactEmail: school.contactEmail,
    contactPhone: school.contactPhone,
    efficiencyRating: String(school.efficiencyRating),
    reviewHighlights:
      school.reviewHighlights.length > 0 ? school.reviewHighlights : [""],
    financingAvailable: school.financing.available,
    financingDescription: school.financing.description,
  };
}

interface SchoolFormModalProps {
  mode: "add" | "edit";
  school?: School;
  onClose: () => void;
}

export function SchoolFormModal({
  mode,
  school,
  onClose,
}: SchoolFormModalProps) {
  const [form, setForm] = useState<FormState>(
    mode === "edit" && school ? schoolToForm(school) : defaultForm(),
  );
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});

  const addSchool = useAddSchool();
  const updateSchool = useUpdateSchool();
  const isPending = addSchool.isPending || updateSchool.isPending;

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function validate(): boolean {
    const newErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) newErrors.name = "School name is required";
    if (!form.country.trim()) newErrors.country = "Country is required";
    if (!form.foundedYear || Number.isNaN(Number(form.foundedYear)))
      newErrors.foundedYear = "Valid year required";
    if (
      !form.fleetSize ||
      Number.isNaN(Number(form.fleetSize)) ||
      Number(form.fleetSize) < 1
    )
      newErrors.fleetSize = "Valid fleet size required";
    if (!form.contactEmail.trim() || !form.contactEmail.includes("@"))
      newErrors.contactEmail = "Valid email required";
    if (!form.contactPhone.trim()) newErrors.contactPhone = "Phone is required";
    const validPrograms = form.programs.filter(
      (p) =>
        p.durationWeeks &&
        p.costUsd &&
        !Number.isNaN(Number(p.durationWeeks)) &&
        !Number.isNaN(Number(p.costUsd)),
    );
    if (validPrograms.length === 0)
      newErrors.programs = "At least one complete program is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const input: CreateSchoolInput = {
      name: form.name.trim(),
      country: form.country.trim(),
      foundedYear: BigInt(form.foundedYear),
      certification: form.certification,
      fleetSize: BigInt(form.fleetSize),
      aircraftTypes: form.aircraftTypes.filter((a) => a.trim()),
      programs: form.programs
        .filter((p) => p.durationWeeks && p.costUsd)
        .map((p) => ({
          programType: p.programType,
          durationWeeks: BigInt(p.durationWeeks),
          costUsd: BigInt(p.costUsd),
        })),
      contactEmail: form.contactEmail.trim(),
      contactPhone: form.contactPhone.trim(),
      efficiencyRating: BigInt(form.efficiencyRating),
      reviewHighlights: form.reviewHighlights.filter((r) => r.trim()),
      financing: {
        available: form.financingAvailable,
        description: form.financingDescription.trim(),
      },
    };

    try {
      if (mode === "add") {
        await addSchool.mutateAsync(input);
        toast.success("School added successfully!");
      } else if (school) {
        await updateSchool.mutateAsync({ id: school.id, input });
        toast.success("School updated successfully!");
      }
      onClose();
    } catch (_err) {
      toast.error(
        `Failed to ${mode === "add" ? "add" : "update"} school. Please try again.`,
      );
    }
  }

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="max-w-2xl max-h-[90vh] overflow-y-auto"
        data-ocid="admin.school_form.dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-xl">
            {mode === "add" ? "Add New School" : `Edit: ${school?.name}`}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 pt-2">
          {/* Basic Info */}
          <FormSection title="Basic Information">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="School Name" error={errors.name} required>
                <Input
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="e.g. Embry-Riddle Aeronautical University"
                  className={cn(errors.name && "border-destructive")}
                  data-ocid="admin.school_form.name_input"
                />
              </Field>
              <Field label="Country" error={errors.country} required>
                <Input
                  value={form.country}
                  onChange={(e) => update("country", e.target.value)}
                  placeholder="e.g. United States"
                  className={cn(errors.country && "border-destructive")}
                  data-ocid="admin.school_form.country_input"
                />
              </Field>
              <Field label="Founded Year" error={errors.foundedYear} required>
                <Input
                  type="number"
                  value={form.foundedYear}
                  onChange={(e) => update("foundedYear", e.target.value)}
                  placeholder="e.g. 1965"
                  min={1900}
                  max={new Date().getFullYear()}
                  className={cn(errors.foundedYear && "border-destructive")}
                  data-ocid="admin.school_form.founded_year_input"
                />
              </Field>
              <Field label="Fleet Size" error={errors.fleetSize} required>
                <Input
                  type="number"
                  value={form.fleetSize}
                  onChange={(e) => update("fleetSize", e.target.value)}
                  placeholder="e.g. 45"
                  min={1}
                  className={cn(errors.fleetSize && "border-destructive")}
                  data-ocid="admin.school_form.fleet_size_input"
                />
              </Field>
              <Field label="Certification Type">
                <Select
                  value={form.certification}
                  onValueChange={(v) =>
                    update("certification", v as CertificationType)
                  }
                >
                  <SelectTrigger data-ocid="admin.school_form.certification_select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.values(CertificationType).map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Efficiency Rating (1–5)">
                <Select
                  value={form.efficiencyRating}
                  onValueChange={(v) => update("efficiencyRating", v)}
                >
                  <SelectTrigger data-ocid="admin.school_form.rating_select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {["1", "2", "3", "4", "5"].map((r) => (
                      <SelectItem key={r} value={r}>
                        {"★".repeat(Number(r))} {r}/5
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
            </div>
          </FormSection>

          {/* Contact */}
          <FormSection title="Contact Details">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Email" error={errors.contactEmail} required>
                <Input
                  type="email"
                  value={form.contactEmail}
                  onChange={(e) => update("contactEmail", e.target.value)}
                  placeholder="admissions@school.edu"
                  className={cn(errors.contactEmail && "border-destructive")}
                  data-ocid="admin.school_form.email_input"
                />
              </Field>
              <Field label="Phone" error={errors.contactPhone} required>
                <Input
                  type="tel"
                  value={form.contactPhone}
                  onChange={(e) => update("contactPhone", e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className={cn(errors.contactPhone && "border-destructive")}
                  data-ocid="admin.school_form.phone_input"
                />
              </Field>
            </div>
          </FormSection>

          {/* Aircraft Types */}
          <FormSection title="Aircraft Types">
            <MultiInput
              values={form.aircraftTypes}
              onChange={(v) => update("aircraftTypes", v)}
              placeholder="e.g. Cessna 172"
              addLabel="Add aircraft"
              ocidPrefix="admin.school_form.aircraft"
            />
          </FormSection>

          {/* Programs */}
          <FormSection title="Programs" error={errors.programs}>
            <div className="space-y-3">
              {form.programs.map((prog, idx) => (
                <div
                  key={prog.id}
                  className="grid grid-cols-[1fr_1fr_1fr_auto] gap-2 items-end"
                >
                  <Field label={idx === 0 ? "Program Type" : undefined}>
                    <Select
                      value={prog.programType}
                      onValueChange={(v) => {
                        const updated = form.programs.map((p) =>
                          p.id === prog.id
                            ? { ...p, programType: v as ProgramType }
                            : p,
                        );
                        update("programs", updated);
                      }}
                    >
                      <SelectTrigger
                        className="text-sm"
                        data-ocid={`admin.school_form.program_type_select.${idx + 1}`}
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.values(ProgramType).map((pt) => (
                          <SelectItem key={pt} value={pt}>
                            {pt}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field label={idx === 0 ? "Duration (weeks)" : undefined}>
                    <Input
                      type="number"
                      value={prog.durationWeeks}
                      onChange={(e) => {
                        const updated = form.programs.map((p) =>
                          p.id === prog.id
                            ? { ...p, durationWeeks: e.target.value }
                            : p,
                        );
                        update("programs", updated);
                      }}
                      placeholder="Weeks"
                      min={1}
                      data-ocid={`admin.school_form.program_duration_input.${idx + 1}`}
                    />
                  </Field>
                  <Field label={idx === 0 ? "Cost (USD)" : undefined}>
                    <Input
                      type="number"
                      value={prog.costUsd}
                      onChange={(e) => {
                        const updated = form.programs.map((p) =>
                          p.id === prog.id
                            ? { ...p, costUsd: e.target.value }
                            : p,
                        );
                        update("programs", updated);
                      }}
                      placeholder="Cost"
                      min={0}
                      data-ocid={`admin.school_form.program_cost_input.${idx + 1}`}
                    />
                  </Field>
                  <div className={idx === 0 ? "pb-0" : ""}>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="h-9 w-9 p-0 text-muted-foreground hover:text-destructive"
                      onClick={() => {
                        if (form.programs.length > 1) {
                          update(
                            "programs",
                            form.programs.filter((p) => p.id !== prog.id),
                          );
                        }
                      }}
                      disabled={form.programs.length <= 1}
                      aria-label="Remove program"
                      data-ocid={`admin.school_form.remove_program_button.${idx + 1}`}
                    >
                      <Minus size={14} />
                    </Button>
                  </div>
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="gap-1.5 text-xs"
                onClick={() =>
                  update("programs", [
                    ...form.programs,
                    {
                      id: `prog-new-${Date.now()}`,
                      programType: ProgramType.PPL,
                      durationWeeks: "",
                      costUsd: "",
                    },
                  ])
                }
                data-ocid="admin.school_form.add_program_button"
              >
                <Plus size={12} /> Add Program
              </Button>
            </div>
          </FormSection>

          {/* Review Highlights */}
          <FormSection title="Review Highlights">
            <MultiInput
              values={form.reviewHighlights}
              onChange={(v) => update("reviewHighlights", v)}
              placeholder="e.g. Outstanding completion rates — 94% graduate on schedule"
              addLabel="Add highlight"
              multiline
              ocidPrefix="admin.school_form.highlight"
            />
          </FormSection>

          {/* Financing */}
          <FormSection title="Financing">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Switch
                  id="financing-toggle"
                  checked={form.financingAvailable}
                  onCheckedChange={(v) => update("financingAvailable", v)}
                  data-ocid="admin.school_form.financing_toggle"
                />
                <Label htmlFor="financing-toggle" className="cursor-pointer">
                  Financing available for students
                </Label>
              </div>
              <Field label="Financing Description">
                <Textarea
                  value={form.financingDescription}
                  onChange={(e) =>
                    update("financingDescription", e.target.value)
                  }
                  placeholder="Describe the financing options available to students…"
                  rows={3}
                  data-ocid="admin.school_form.financing_description_input"
                />
              </Field>
            </div>
          </FormSection>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-2 border-t border-border">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isPending}
              data-ocid="admin.school_form.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              className="gap-2 min-w-[120px]"
              data-ocid="admin.school_form.submit_button"
            >
              {isPending && <Loader2 size={14} className="animate-spin" />}
              {isPending
                ? mode === "add"
                  ? "Adding…"
                  : "Saving…"
                : mode === "add"
                  ? "Add School"
                  : "Save Changes"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function FormSection({
  title,
  children,
  error,
}: {
  title: string;
  children: React.ReactNode;
  error?: string;
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <div className="flex-1 h-px bg-border" />
      </div>
      {children}
      {error && (
        <p className="text-xs text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function Field({
  label,
  children,
  error,
  required,
}: {
  label?: string;
  children: React.ReactNode;
  error?: string;
  required?: boolean;
}) {
  return (
    <div className="space-y-1.5">
      {label && (
        <Label className="text-sm font-medium text-foreground">
          {label}
          {required && <span className="text-destructive ml-0.5">*</span>}
        </Label>
      )}
      {children}
      {error && (
        <p
          className="text-xs text-destructive"
          role="alert"
          data-ocid="form.field_error"
        >
          {error}
        </p>
      )}
    </div>
  );
}

function MultiInput({
  values,
  onChange,
  placeholder,
  addLabel,
  multiline = false,
  ocidPrefix,
}: {
  values: string[];
  onChange: (values: string[]) => void;
  placeholder: string;
  addLabel: string;
  multiline?: boolean;
  ocidPrefix: string;
}) {
  // Maintain stable item IDs using a counter stored in a ref
  const [items, setItems] = useState<Array<{ id: string; value: string }>>(() =>
    values.map((v, i) => ({
      id: `${ocidPrefix}-${Date.now()}-${i}`,
      value: v,
    })),
  );

  const syncUp = (updated: Array<{ id: string; value: string }>) => {
    setItems(updated);
    onChange(updated.map((x) => x.value));
  };

  const handleChange = (id: string, val: string) => {
    syncUp(
      items.map((item) => (item.id === id ? { ...item, value: val } : item)),
    );
  };

  const handleRemove = (id: string) => {
    if (items.length > 1) {
      syncUp(items.filter((item) => item.id !== id));
    }
  };

  const handleAdd = () => {
    syncUp([...items, { id: `${ocidPrefix}-${Date.now()}-new`, value: "" }]);
  };

  return (
    <div className="space-y-2">
      {items.map((item, idx) => (
        <div key={item.id} className="flex items-start gap-2">
          {multiline ? (
            <Textarea
              value={item.value}
              onChange={(e) => handleChange(item.id, e.target.value)}
              placeholder={placeholder}
              rows={2}
              className="flex-1 text-sm resize-none"
              data-ocid={`${ocidPrefix}_input.${idx + 1}`}
            />
          ) : (
            <Input
              value={item.value}
              onChange={(e) => handleChange(item.id, e.target.value)}
              placeholder={placeholder}
              className="flex-1 text-sm"
              data-ocid={`${ocidPrefix}_input.${idx + 1}`}
            />
          )}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-9 w-9 p-0 text-muted-foreground hover:text-destructive shrink-0 mt-0"
            onClick={() => handleRemove(item.id)}
            disabled={items.length <= 1}
            aria-label="Remove item"
            data-ocid={`${ocidPrefix}_remove_button.${idx + 1}`}
          >
            <X size={14} />
          </Button>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="gap-1.5 text-xs"
        onClick={handleAdd}
        data-ocid={`${ocidPrefix}_add_button`}
      >
        <Plus size={12} /> {addLabel}
      </Button>
    </div>
  );
}
