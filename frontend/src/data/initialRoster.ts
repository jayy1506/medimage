export interface ManagedUser {
  id: string;
  firebase_uid?: string;
  email: string;
  full_name: string;
  username?: string;
  initials?: string;
  role: "student" | "faculty" | "admin";
  status: "active" | "disabled" | "pending_first_login" | "pending_password_change";
  enrollment_number?: string | null;
  faculty_id?: string | null;
  department?: string | null;
  academic_year?: string | null;
  semester?: string | null;
  batch?: string | null;
  designation?: string | null;
  permissions?: string[];
  assigned_subject_ids?: string[];
  created_at: string;
  force_password_change?: boolean;
  must_change_password?: boolean;
  password_changed_at?: string | null;
  password_reset_at?: string | null;
  password_reset_by?: string | null;
  temporary_password_expires_at?: string | null;
  last_login_at?: string | null;
  auth_sync_status?: "synced" | "sync_failed" | "pending_reconciliation";
}

export const mergeRosterLists = (primary: ManagedUser[], secondary: ManagedUser[]): ManagedUser[] => {
  const map = new Map<string, ManagedUser>();
  for (const u of secondary) {
    if (u?.email) map.set(u.email.toLowerCase().trim(), u);
  }
  for (const u of primary) {
    if (u?.email) map.set(u.email.toLowerCase().trim(), u);
  }
  return Array.from(map.values());
};

export const INITIAL_ROSTER_USERS: ManagedUser[] = [];
