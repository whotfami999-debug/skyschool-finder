import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { School } from "@/hooks/useAdminMutations";
import { cn } from "@/lib/utils";
import { Edit2, Globe, Star, Trash2 } from "lucide-react";

interface SchoolsTableProps {
  schools: School[];
  isLoading: boolean;
  onEdit: (school: School) => void;
  onDelete: (school: School) => void;
}

export function SchoolsTable({
  schools,
  isLoading,
  onEdit,
  onDelete,
}: SchoolsTableProps) {
  if (isLoading) {
    return (
      <div
        className="bg-card border border-border rounded-xl overflow-hidden"
        data-ocid="admin.schools.loading_state"
      >
        <div className="divide-y divide-border">
          {Array.from({ length: 5 }, (_, i) => `skel-${i}`).map((k) => (
            <div key={k} className="flex items-center gap-4 px-6 py-4">
              <Skeleton className="h-4 w-48" />
              <Skeleton className="h-4 w-24 ml-auto" />
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-8 w-20" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (schools.length === 0) {
    return (
      <div
        className="bg-card border border-border rounded-xl flex flex-col items-center justify-center py-16 text-center"
        data-ocid="admin.schools.empty_state"
      >
        <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-4">
          <Globe size={20} className="text-muted-foreground" />
        </div>
        <p className="font-medium text-foreground mb-1">No schools yet</p>
        <p className="text-sm text-muted-foreground mb-4">
          Add a school manually or use the "Seed Sample Data" button to get
          started.
        </p>
      </div>
    );
  }

  return (
    <div
      className="bg-card border border-border rounded-xl overflow-hidden"
      data-ocid="admin.schools.table"
    >
      {/* Desktop table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40">
              <th className="text-left px-6 py-3 font-medium text-muted-foreground">
                #
              </th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">
                School
              </th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">
                Country
              </th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">
                Certification
              </th>
              <th className="text-center px-4 py-3 font-medium text-muted-foreground">
                Rating
              </th>
              <th className="text-right px-6 py-3 font-medium text-muted-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {schools.map((school, idx) => (
              <tr
                key={String(school.id)}
                className="hover:bg-muted/20 transition-colors"
                data-ocid={`admin.schools.item.${idx + 1}`}
              >
                <td className="px-6 py-4 text-muted-foreground tabular-nums">
                  {idx + 1}
                </td>
                <td className="px-4 py-4">
                  <div className="font-medium text-foreground truncate max-w-[280px]">
                    {school.name}
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    Est. {String(school.foundedYear)} · Fleet:{" "}
                    {String(school.fleetSize)} aircraft
                  </div>
                </td>
                <td className="px-4 py-4 text-muted-foreground">
                  {school.country}
                </td>
                <td className="px-4 py-4">
                  <Badge variant="outline" className="text-xs">
                    {school.certification}
                  </Badge>
                </td>
                <td className="px-4 py-4 text-center">
                  <RatingDisplay rating={Number(school.efficiencyRating)} />
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onEdit(school)}
                      className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
                      aria-label={`Edit ${school.name}`}
                      data-ocid={`admin.schools.edit_button.${idx + 1}`}
                    >
                      <Edit2 size={14} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDelete(school)}
                      className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
                      aria-label={`Delete ${school.name}`}
                      data-ocid={`admin.schools.delete_button.${idx + 1}`}
                    >
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden divide-y divide-border">
        {schools.map((school, idx) => (
          <div
            key={String(school.id)}
            className="px-4 py-4 space-y-2"
            data-ocid={`admin.schools.item.${idx + 1}`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="font-medium text-foreground truncate">
                  {school.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {school.country}
                </p>
              </div>
              <RatingDisplay rating={Number(school.efficiencyRating)} />
            </div>
            <div className="flex items-center justify-between gap-2">
              <Badge variant="outline" className="text-xs">
                {school.certification}
              </Badge>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onEdit(school)}
                  className="h-7 px-2 text-xs gap-1 text-muted-foreground hover:text-foreground"
                  data-ocid={`admin.schools.edit_button.${idx + 1}`}
                >
                  <Edit2 size={12} /> Edit
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDelete(school)}
                  className="h-7 px-2 text-xs gap-1 text-muted-foreground hover:text-destructive"
                  data-ocid={`admin.schools.delete_button.${idx + 1}`}
                >
                  <Trash2 size={12} /> Delete
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RatingDisplay({ rating }: { rating: number }) {
  return (
    <span
      className="inline-flex items-center gap-0.5"
      aria-label={`Rating: ${rating}/5`}
    >
      {Array.from({ length: 5 }, (_, i) => `star-pos-${i + 1}`).map((k, i) => (
        <Star
          key={k}
          size={12}
          className={cn(
            i < rating
              ? "fill-accent text-accent"
              : "fill-muted text-muted-foreground/30",
          )}
        />
      ))}
    </span>
  );
}
