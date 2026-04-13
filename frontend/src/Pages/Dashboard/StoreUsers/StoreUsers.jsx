import React from "react";
import { ShieldAlert, UserCog } from "lucide-react";

import { useAuth } from "@/Context/AuthContext";
import { Button } from "@/Components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Input } from "@/Components/ui/input";
import { apiClient } from "@/lib/apiClient";

function StoreUsers() {
  const { user: currentUser } = useAuth();
  const isSuperAdmin = currentUser?.role === "superadmin";
  const [users, setUsers] = React.useState([]);
  const [orgs, setOrgs] = React.useState([]);
  const [search, setSearch] = React.useState("");
  const [loading, setLoading] = React.useState(true);
  const [workingUid, setWorkingUid] = React.useState("");
  const [editingState, setEditingState] = React.useState({});

  const fetchUsers = React.useCallback(async () => {
    setLoading(true);
    try {
      const response = await apiClient.get("/auth/org-users");
      setUsers(response.data || []);
    } catch {
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  React.useEffect(() => {
    if (!isSuperAdmin) return;
    apiClient
      .get("/auth/orgs")
      .then((response) => setOrgs(response.data || []))
      .catch(() => setOrgs([]));
  }, [isSuperAdmin]);

  React.useEffect(() => {
    setEditingState((prev) => {
      const next = { ...prev };
      users.forEach((u) => {
        if (!next[u.uid]) {
          next[u.uid] = { role: u.role || "staff", orgId: u.orgId || "default-org" };
        }
      });
      return next;
    });
  }, [users]);

  const revokeSession = async (uid) => {
    setWorkingUid(uid);
    try {
      await apiClient.post("/auth/revoke-session", { uid });
      await fetchUsers();
    } finally {
      setWorkingUid("");
    }
  };

  const updateAccess = async (uid) => {
    const selected = editingState[uid];
    if (!selected) return;
    setWorkingUid(uid);
    try {
      await apiClient.patch(`/auth/users/${uid}/access`, selected);
      await fetchUsers();
    } finally {
      setWorkingUid("");
    }
  };

  const filtered = users.filter((user) => {
    const text = `${user.name || ""} ${user.email || ""}`.toLowerCase();
    return text.includes(search.toLowerCase());
  });

  return (
    <Card>
      <CardHeader className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <CardTitle className="flex items-center gap-2 text-xl">
          <UserCog size={18} />
          User Session Control
        </CardTitle>
        <Input className="max-w-sm" placeholder="Search users by name/email..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </CardHeader>
      <CardContent className="space-y-3">
        {loading ? (
          <p className="text-sm text-muted-foreground">Loading organization users...</p>
        ) : filtered.length === 0 ? (
          <p className="text-sm text-muted-foreground">No organization users found.</p>
        ) : (
          <div className="space-y-2">
            {filtered.map((user) => (
              <div key={user.uid} className="flex flex-col gap-3 rounded-lg border p-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="font-semibold">{user.name || "Unnamed User"}</p>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                  <p className="text-xs text-muted-foreground">Role: {user.role || "staff"} | Org: {user.orgId || "-"}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {isSuperAdmin && (
                    <>
                      <select
                        className="h-9 rounded-md border border-input bg-background px-2 text-sm"
                        value={editingState[user.uid]?.role || "staff"}
                        onChange={(e) =>
                          setEditingState((prev) => ({
                            ...prev,
                            [user.uid]: { ...(prev[user.uid] || {}), role: e.target.value }
                          }))
                        }
                      >
                        <option value="superadmin">superadmin</option>
                        <option value="organization_admin">organization_admin</option>
                        <option value="staff">staff</option>
                      </select>
                      <select
                        className="h-9 rounded-md border border-input bg-background px-2 text-sm"
                        value={editingState[user.uid]?.orgId || "default-org"}
                        onChange={(e) =>
                          setEditingState((prev) => ({
                            ...prev,
                            [user.uid]: { ...(prev[user.uid] || {}), orgId: e.target.value }
                          }))
                        }
                      >
                        {[...new Set([...(orgs || []), editingState[user.uid]?.orgId || user.orgId || "default-org"])].map((org) => (
                          <option key={org} value={org}>
                            {org}
                          </option>
                        ))}
                      </select>
                      <Button size="sm" variant="outline" onClick={() => updateAccess(user.uid)} disabled={workingUid === user.uid}>
                        {workingUid === user.uid ? "Saving..." : "Save Access"}
                      </Button>
                    </>
                  )}
                  <Button variant="destructive" size="sm" onClick={() => revokeSession(user.uid)} disabled={workingUid === user.uid}>
                    <ShieldAlert className="mr-2" size={14} />
                    {workingUid === user.uid ? "Revoking..." : "Force Logout"}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default StoreUsers;
