import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAdminSchools,
  useDeleteSchool,
  useIsAdmin,
  useSeedSchools,
} from "@/hooks/useAdminMutations";
import type { School } from "@/hooks/useAdminMutations";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import {
  AlertTriangle,
  Database,
  LogIn,
  LogOut,
  Plane,
  Plus,
  Shield,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { DeleteSchoolDialog } from "./admin/DeleteSchoolDialog";
import { SchoolFormModal } from "./admin/SchoolFormModal";
import { SchoolsTable } from "./admin/SchoolsTable";

export default function AdminPage() {
  const { isAuthenticated, isInitializing, isLoggingIn, login, clear } =
    useInternetIdentity();
  const queryClient = useQueryClient();
  const { data: isAdmin, isLoading: adminLoading } = useIsAdmin();

  const handleLogout = () => {
    clear();
    queryClient.clear();
  };

  if (isInitializing) {
    return <AdminLoadingScreen />;
  }

  if (!isAuthenticated) {
    return <LoginPrompt onLogin={login} isLoggingIn={isLoggingIn} />;
  }

  if (adminLoading) {
    return <AdminLoadingScreen />;
  }

  if (!isAdmin) {
    return <AccessDenied onLogout={handleLogout} />;
  }

  return <AdminDashboard onLogout={handleLogout} />;
}

function AdminLoadingScreen() {
  return (
    <div
      className="flex-1 flex items-center justify-center py-24"
      data-ocid="admin.loading_state"
    >
      <div className="text-center space-y-4">
        <div className="w-12 h-12 rounded-xl sky-gradient flex items-center justify-center mx-auto shadow-md">
          <Shield size={24} className="text-white" />
        </div>
        <div className="space-y-2">
          <Skeleton className="h-5 w-40 mx-auto" />
          <Skeleton className="h-4 w-56 mx-auto" />
        </div>
      </div>
    </div>
  );
}

function LoginPrompt({
  onLogin,
  isLoggingIn,
}: {
  onLogin: () => void;
  isLoggingIn: boolean;
}) {
  return (
    <div
      className="flex-1 flex items-center justify-center py-24 px-4"
      data-ocid="admin.login_prompt"
    >
      <div className="max-w-md w-full text-center space-y-8">
        {/* Icon */}
        <div className="w-20 h-20 rounded-2xl sky-gradient flex items-center justify-center mx-auto shadow-lg">
          <Plane size={36} className="text-white rotate-45" />
        </div>

        {/* Text */}
        <div className="space-y-3">
          <h1 className="text-3xl font-display font-bold text-foreground">
            Admin Portal
          </h1>
          <p className="text-muted-foreground text-lg">
            Manage flying schools, programs, and content for SkySchool Finder.
          </p>
        </div>

        {/* Login card */}
        <div className="bg-card border border-border rounded-2xl p-8 shadow-sm space-y-4">
          <div className="flex items-center gap-2 justify-center text-muted-foreground text-sm">
            <Shield size={16} />
            <span>Administrator access required</span>
          </div>
          <Button
            size="lg"
            className="w-full gap-2"
            onClick={onLogin}
            disabled={isLoggingIn}
            data-ocid="admin.login_button"
          >
            <LogIn size={18} />
            {isLoggingIn
              ? "Opening Internet Identity…"
              : "Sign in with Internet Identity"}
          </Button>
          <p className="text-xs text-muted-foreground">
            The first user to sign in is automatically granted admin access.
          </p>
        </div>
      </div>
    </div>
  );
}

function AccessDenied({ onLogout }: { onLogout: () => void }) {
  return (
    <div
      className="flex-1 flex items-center justify-center py-24 px-4"
      data-ocid="admin.access_denied"
    >
      <div className="max-w-md w-full text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center mx-auto">
          <AlertTriangle size={28} className="text-destructive" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-display font-bold text-foreground">
            Access Denied
          </h2>
          <p className="text-muted-foreground">
            Your account does not have administrator privileges.
          </p>
        </div>
        <Button
          variant="outline"
          onClick={onLogout}
          className="gap-2"
          data-ocid="admin.logout_button"
        >
          <LogOut size={16} />
          Sign out
        </Button>
      </div>
    </div>
  );
}

function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const { data: schools, isLoading, error } = useAdminSchools();
  const deleteSchool = useDeleteSchool();
  const seedSchools = useSeedSchools();

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingSchool, setEditingSchool] = useState<School | null>(null);
  const [deletingSchool, setDeletingSchool] = useState<School | null>(null);

  const handleSeedSchools = async () => {
    try {
      await seedSchools.mutateAsync();
      toast.success("Sample schools seeded successfully!");
    } catch (_err) {
      toast.error("Failed to seed schools. Please try again.");
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deletingSchool) return;
    try {
      await deleteSchool.mutateAsync(deletingSchool.id);
      toast.success(`"${deletingSchool.name}" deleted successfully.`);
      setDeletingSchool(null);
    } catch (_err) {
      toast.error("Failed to delete school. Please try again.");
    }
  };

  return (
    <div className="flex-1 bg-background" data-ocid="admin.page">
      {/* Admin header bar */}
      <div className="bg-card border-b border-border px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Shield size={16} className="text-primary" />
            </div>
            <div>
              <h1 className="font-display font-bold text-lg text-foreground leading-none">
                Admin Dashboard
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                Manage flying schools
              </p>
            </div>
            <Badge variant="secondary" className="hidden sm:inline-flex">
              Admin
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onLogout}
              className="gap-1.5"
              data-ocid="admin.logout_button"
            >
              <LogOut size={14} />
              <span className="hidden sm:inline">Sign out</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Action row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-muted-foreground text-sm">
              {isLoading
                ? "Loading schools…"
                : `${schools?.length ?? 0} school${(schools?.length ?? 0) !== 1 ? "s" : ""} in database`}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleSeedSchools}
              disabled={seedSchools.isPending}
              className="gap-1.5"
              data-ocid="admin.seed_button"
            >
              <Database size={14} />
              {seedSchools.isPending ? "Seeding…" : "Seed Sample Data"}
            </Button>
            <Button
              size="sm"
              onClick={() => setShowAddModal(true)}
              className="gap-1.5"
              data-ocid="admin.add_school_button"
            >
              <Plus size={14} />
              Add School
            </Button>
          </div>
        </div>

        {/* Schools table */}
        {error ? (
          <div
            className="bg-destructive/5 border border-destructive/20 rounded-xl p-6 text-center"
            data-ocid="admin.error_state"
          >
            <AlertTriangle
              size={24}
              className="text-destructive mx-auto mb-2"
            />
            <p className="text-destructive font-medium">
              Failed to load schools
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Check your connection and try again.
            </p>
          </div>
        ) : (
          <SchoolsTable
            schools={schools ?? []}
            isLoading={isLoading}
            onEdit={setEditingSchool}
            onDelete={setDeletingSchool}
          />
        )}
      </div>

      {/* Modals */}
      {showAddModal && (
        <SchoolFormModal mode="add" onClose={() => setShowAddModal(false)} />
      )}
      {editingSchool && (
        <SchoolFormModal
          mode="edit"
          school={editingSchool}
          onClose={() => setEditingSchool(null)}
        />
      )}
      {deletingSchool && (
        <DeleteSchoolDialog
          school={deletingSchool}
          isDeleting={deleteSchool.isPending}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeletingSchool(null)}
        />
      )}
    </div>
  );
}
