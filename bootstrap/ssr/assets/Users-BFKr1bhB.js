import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { useState, useEffect, useCallback } from "react";
import { usePage, Head, router } from "@inertiajs/react";
import { D as DashboardLayout } from "./DashboardLayout-BIIecIG7.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-Cu2A6tA2.js";
import { I as Input, B as Button } from "./button-2vTAXPs7.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-C1ooHH3B.js";
import { B as Badge } from "./badge-B8ph6SKh.js";
import { Search, Shield, RefreshCw } from "lucide-react";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-D3ugfHV0.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-BOgEMPGl.js";
import { C as Checkbox } from "./checkbox-BbRoEFe0.js";
import { L as Label } from "./label-CNvk9rvV.js";
import { u as useToast } from "./use-toast-CULJV9c_.js";
import { u as useAuth } from "./useAuth-BNR2KP9l.js";
import "../ssr.js";
import "react-dom/server";
import "@inertiajs/react/server";
import "@tanstack/react-query";
import "@radix-ui/react-tooltip";
import "clsx";
import "tailwind-merge";
import "@radix-ui/react-collapsible";
import "./FlashHandler-Dr8sWV7A.js";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "@radix-ui/react-select";
import "@radix-ui/react-dialog";
import "@radix-ui/react-checkbox";
import "@radix-ui/react-label";
import "@radix-ui/react-scroll-area";
import "axios";
function debounce(func, waitFor) {
  let timeout = null;
  const debounced = (...args) => {
    if (timeout !== null) {
      clearTimeout(timeout);
      timeout = null;
    }
    timeout = setTimeout(() => func(...args), waitFor);
  };
  return debounced;
}
function Users() {
  const { initialUsers, roles, allPermissions, filters } = usePage().props;
  const [users, setUsers] = useState(initialUsers?.data || []);
  const [searchTerm, setSearchTerm] = useState(filters?.search || "");
  const [selectedRole, setSelectedRole] = useState(filters?.role || "all");
  const [isLoading, setIsLoading] = useState(false);
  useToast();
  const { user: authUser } = useAuth();
  const [isPermissionDialogOpen, setIsPermissionDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [userPermissions, setUserPermissions] = useState([]);
  const [isPermissionsLoading, setIsPermissionsLoading] = useState(false);
  useEffect(() => {
    if (initialUsers?.data) {
      setUsers(initialUsers.data);
    }
  }, [initialUsers]);
  const fetchUsers = useCallback(
    debounce((search, role) => {
      setIsLoading(true);
      router.get(
        "/users",
        {
          search: search || void 0,
          role: role && role !== "all" ? role : void 0
        },
        {
          preserveState: true,
          preserveScroll: true,
          only: ["initialUsers", "filters"],
          onFinish: () => setIsLoading(false)
        }
      );
    }, 300),
    []
  );
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    fetchUsers(value, selectedRole);
  };
  const handleRoleChange = (value) => {
    setSelectedRole(value);
    fetchUsers(searchTerm, value);
  };
  const getStatusBadgeVariant = (status) => {
    switch (status.toLowerCase()) {
      case "active":
        return "default";
      case "inactive":
        return "destructive";
      case "suspended":
        return "destructive";
      default:
        return "secondary";
    }
  };
  const handleOpenPermissionsDialog = (user) => {
    setSelectedUser(user);
    if (user.permissions) {
      setUserPermissions(user.permissions);
    } else {
      setUserPermissions([]);
    }
    setIsPermissionDialogOpen(true);
  };
  const handleTogglePermission = (permissionName) => {
    setUserPermissions((prev) => {
      if (prev.includes(permissionName)) {
        return prev.filter((p) => p !== permissionName);
      } else {
        return [...prev, permissionName];
      }
    });
  };
  const handleSavePermissions = () => {
    if (!selectedUser) return;
    setIsPermissionsLoading(true);
    router.post(
      `/users/${selectedUser.id}/sync-permissions`,
      {
        permissions: userPermissions
      },
      {
        onSuccess: () => {
          setIsPermissionDialogOpen(false);
        },
        onError: (errors) => {
        },
        onFinish: () => setIsPermissionsLoading(false)
      }
    );
  };
  return /* @__PURE__ */ jsxs(DashboardLayout, { children: [
    /* @__PURE__ */ jsx(Head, { title: "Users" }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h1", { className: "text-2xl md:text-3xl font-bold", children: "Manage Users" }),
        /* @__PURE__ */ jsx("p", { className: "text-muted-foreground mt-2", children: "View all users, their roles, and employee information." })
      ] }),
      /* @__PURE__ */ jsxs(Card, { children: [
        /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, { children: "All Users" }) }),
        /* @__PURE__ */ jsxs(CardContent, { children: [
          /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row gap-4 mb-6", children: [
            /* @__PURE__ */ jsxs("div", { className: "relative flex-1", children: [
              /* @__PURE__ */ jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
              /* @__PURE__ */ jsx(
                Input,
                {
                  placeholder: "Search by name or email...",
                  value: searchTerm,
                  onChange: handleSearchChange,
                  className: "pl-9"
                }
              )
            ] }),
            /* @__PURE__ */ jsx("div", { className: "w-full sm:w-[200px]", children: /* @__PURE__ */ jsxs(
              Select,
              {
                value: selectedRole,
                onValueChange: handleRoleChange,
                children: [
                  /* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "All Roles" }) }),
                  /* @__PURE__ */ jsxs(SelectContent, { children: [
                    /* @__PURE__ */ jsx(SelectItem, { value: "all", children: "All Roles" }),
                    roles.map((role) => /* @__PURE__ */ jsx(
                      SelectItem,
                      {
                        value: role.name,
                        children: role.name
                      },
                      role.id
                    ))
                  ] })
                ]
              }
            ) })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "rounded-md border overflow-x-auto", children: /* @__PURE__ */ jsxs(Table, { children: [
            /* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
              /* @__PURE__ */ jsx(TableHead, { children: "User" }),
              /* @__PURE__ */ jsx(TableHead, { children: "Roles" }),
              /* @__PURE__ */ jsx(TableHead, { children: "Designation" }),
              /* @__PURE__ */ jsx(TableHead, { children: "Phone" }),
              /* @__PURE__ */ jsx(TableHead, { children: "Status" }),
              /* @__PURE__ */ jsx(TableHead, { className: "text-right", children: "Actions" })
            ] }) }),
            /* @__PURE__ */ jsx(TableBody, { children: users.length > 0 ? users.map((user) => /* @__PURE__ */ jsxs(TableRow, { children: [
              /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("p", { className: "font-medium", children: user.name }),
                /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: user.email })
              ] }) }),
              /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-1", children: user.roles.length > 0 ? user.roles.map(
                (role, idx) => /* @__PURE__ */ jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: "bg-primary/5",
                    children: role
                  },
                  idx
                )
              ) : /* @__PURE__ */ jsx("span", { className: "text-muted-foreground text-sm", children: "No role" }) }) }),
              /* @__PURE__ */ jsx(TableCell, { children: user.designation }),
              /* @__PURE__ */ jsx(TableCell, { children: user.phone }),
              /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(
                Badge,
                {
                  variant: getStatusBadgeVariant(
                    user.employeeStatus
                  ),
                  children: user.employeeStatus
                }
              ) }),
              /* @__PURE__ */ jsx(TableCell, { className: "text-right", children: !user.roles.includes(
                "super-admin"
              ) && !user.roles.includes(
                "customer"
              ) && authUser?.id !== user.id && /* @__PURE__ */ jsx(
                Button,
                {
                  variant: "ghost",
                  size: "icon",
                  onClick: () => handleOpenPermissionsDialog(
                    user
                  ),
                  title: "Manage Direct Permissions",
                  children: /* @__PURE__ */ jsx(Shield, { className: "h-4 w-4 text-primary" })
                }
              ) })
            ] }, user.id)) : /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(
              TableCell,
              {
                colSpan: 6,
                className: "text-center h-24 text-muted-foreground",
                children: "No users found"
              }
            ) }) })
          ] }) }),
          initialUsers?.meta?.last_page > 1 && /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mt-6", children: [
            /* @__PURE__ */ jsxs("div", { className: "text-sm text-muted-foreground", children: [
              "Showing ",
              initialUsers.meta.from || 0,
              " to",
              " ",
              initialUsers.meta.to || 0,
              " of",
              " ",
              initialUsers.meta.total,
              " users"
            ] }),
            /* @__PURE__ */ jsx("div", { className: "flex gap-2", children: initialUsers.links.map((link, i) => {
              let label = link.label;
              if (label.includes("&laquo;"))
                label = "«";
              if (label.includes("&raquo;"))
                label = "»";
              return /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: () => {
                    if (link.url) {
                      setIsLoading(true);
                      router.visit(link.url, {
                        preserveScroll: true,
                        only: [
                          "initialUsers"
                        ],
                        onFinish: () => setIsLoading(
                          false
                        )
                      });
                    }
                  },
                  disabled: !link.url || link.active,
                  className: `px-3 py-1 text-sm border rounded hover:bg-muted ${link.active ? "bg-primary text-primary-foreground border-primary" : ""} ${!link.url ? "opacity-50 cursor-not-allowed" : ""}`,
                  dangerouslySetInnerHTML: {
                    __html: label
                  }
                },
                i
              );
            }) })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(
      Dialog,
      {
        open: isPermissionDialogOpen,
        onOpenChange: setIsPermissionDialogOpen,
        children: /* @__PURE__ */ jsxs(DialogContent, { className: "sm:max-w-[600px] max-h-[80vh] flex flex-col", children: [
          /* @__PURE__ */ jsx(DialogHeader, { children: /* @__PURE__ */ jsxs(DialogTitle, { children: [
            "Manage Direct Permissions for ",
            selectedUser?.name
          ] }) }),
          /* @__PURE__ */ jsx("div", { className: "flex-1 overflow-y-auto py-4", children: isPermissionsLoading ? /* @__PURE__ */ jsx("div", { className: "flex justify-center items-center py-8", children: /* @__PURE__ */ jsx(RefreshCw, { className: "animate-spin h-6 w-6 text-muted-foreground" }) }) : /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
            allPermissions?.map((permission) => /* @__PURE__ */ jsxs(
              "div",
              {
                className: "flex items-center space-x-2 border p-2 rounded hover:bg-muted/50",
                children: [
                  /* @__PURE__ */ jsx(
                    Checkbox,
                    {
                      id: `user-perm-${permission.id}`,
                      checked: userPermissions.includes(
                        permission.name
                      ),
                      onCheckedChange: () => handleTogglePermission(
                        permission.name
                      )
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    Label,
                    {
                      htmlFor: `user-perm-${permission.id}`,
                      className: "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer w-full",
                      children: permission.name
                    }
                  )
                ]
              },
              permission.id
            )),
            (!allPermissions || allPermissions.length === 0) && /* @__PURE__ */ jsx("p", { className: "text-muted-foreground col-span-2 text-center", children: "No permissions found in the system." })
          ] }) }),
          /* @__PURE__ */ jsxs(DialogFooter, { children: [
            /* @__PURE__ */ jsx(
              Button,
              {
                variant: "outline",
                onClick: () => setIsPermissionDialogOpen(false),
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsx(
              Button,
              {
                onClick: handleSavePermissions,
                disabled: isPermissionsLoading,
                children: isPermissionsLoading ? /* @__PURE__ */ jsxs(Fragment, { children: [
                  /* @__PURE__ */ jsx(RefreshCw, { className: "mr-2 h-4 w-4 animate-spin" }),
                  "Saving..."
                ] }) : "Save Permissions"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
export {
  Users as default
};
