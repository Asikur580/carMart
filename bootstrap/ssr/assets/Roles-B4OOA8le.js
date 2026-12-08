import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { D as DashboardLayout } from "./DashboardLayout-BpoGp2h7.js";
import { B as Button, I as Input } from "./button-2vTAXPs7.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-C1ooHH3B.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-BOgEMPGl.js";
import { A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-5d5lxv_x.js";
import { L as Label } from "./label-CNvk9rvV.js";
import { T as Textarea } from "./textarea-CG14nmNL.js";
import { RefreshCw, Plus, Search, Pencil, Shield, Trash2, ChevronLeft, ChevronRight, ArrowUp } from "lucide-react";
import { u as useToast } from "./use-toast-CULJV9c_.js";
import { C as Checkbox } from "./checkbox-BbRoEFe0.js";
import { B as Badge } from "./badge-B8ph6SKh.js";
import { c as cn } from "../ssr.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-D3ugfHV0.js";
import { u as useAuth } from "./useAuth-BNR2KP9l.js";
import { useForm, router } from "@inertiajs/react";
import "@radix-ui/react-collapsible";
import "./FlashHandler-BtZAzn05.js";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "@radix-ui/react-dialog";
import "@radix-ui/react-alert-dialog";
import "@radix-ui/react-label";
import "@radix-ui/react-scroll-area";
import "@radix-ui/react-checkbox";
import "react-dom/server";
import "@inertiajs/react/server";
import "@tanstack/react-query";
import "@radix-ui/react-tooltip";
import "clsx";
import "tailwind-merge";
import "@radix-ui/react-select";
import "axios";
function ScrollWrapper({ children, className }) {
  return /* @__PURE__ */ jsx("div", { className: cn("overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0", className), children });
}
function Roles({
  initialRoles,
  initialPermissions,
  filters
}) {
  const [roles, setRoles] = useState(initialRoles || []);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState(filters?.search || "");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isPermissionDialogOpen, setIsPermissionDialogOpen] = useState(false);
  const [allPermissions, setAllPermissions] = useState(
    initialPermissions || []
  );
  const [rolePermissions, setRolePermissions] = useState([]);
  const [isPermissionsLoading, setIsPermissionsLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);
  const { data: formData, setData: setFormData, post, put, processing: isFormLoading, errors, reset, clearErrors } = useForm({
    name: "",
    description: ""
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [showScrollTop, setShowScrollTop] = useState(false);
  useToast();
  const { user } = useAuth();
  useEffect(() => {
    if (initialPermissions) {
      setAllPermissions(initialPermissions);
    }
  }, [initialPermissions]);
  const hasPermission = (permission) => {
    const result = user?.permissions?.includes(permission) || false;
    return result;
  };
  const handleRefresh = () => {
    router.reload({
      onStart: () => setIsLoading(true),
      onFinish: () => setIsLoading(false)
    });
  };
  useEffect(() => {
    if (initialRoles) {
      setRoles(initialRoles);
    }
  }, [initialRoles]);
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const filteredRoles = roles.filter(
    (role) => role.name.toLowerCase().includes(searchQuery.toLowerCase()) || role.description && role.description.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const totalPages = Math.ceil(filteredRoles.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedRoles = filteredRoles.slice(startIndex, endIndex);
  const handleSearchChange = (value) => {
    setSearchQuery(value);
    router.get(
      "/roles",
      { search: value },
      { preserveState: true, replace: true }
    );
    setCurrentPage(1);
  };
  const handleItemsPerPageChange = (value) => {
    setItemsPerPage(parseInt(value));
    setCurrentPage(1);
  };
  const handleOpenDialog = (role) => {
    if (role) {
      setSelectedRole(role);
      setFormData({
        name: role.name,
        description: role.description || ""
      });
    } else {
      setSelectedRole(null);
      setFormData({
        name: "",
        description: ""
      });
    }
    clearErrors();
    setIsDialogOpen(true);
  };
  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setSelectedRole(null);
    setFormData({
      name: "",
      description: ""
    });
  };
  const handleSubmit = async () => {
    if (selectedRole) {
      put(`/roles/${selectedRole.id}`, {
        onSuccess: () => {
          handleCloseDialog();
          reset();
        },
        onFinish: () => setIsLoading(false)
      });
    } else {
      post("/roles", {
        onSuccess: () => {
          handleCloseDialog();
          reset();
        },
        onFinish: () => setIsLoading(false)
      });
    }
  };
  const handleOpenDeleteDialog = (role) => {
    if (role.name.toLowerCase() === "super-admin" || role.name.toLowerCase() === "admin" || role.name.toLowerCase() === "customer") {
      return;
    }
    setSelectedRole(role);
    setIsDeleteDialogOpen(true);
  };
  const handleDelete = async () => {
    if (!hasPermission("role.delete")) {
      setIsDeleteDialogOpen(false);
      return;
    }
    if (!selectedRole) return;
    setIsLoading(true);
    router.delete(`/roles/${selectedRole.id}`, {
      onSuccess: () => {
        setIsDeleteDialogOpen(false);
        setSelectedRole(null);
      },
      onError: (errors2) => {
      },
      onFinish: () => setIsLoading(false)
    });
  };
  const handleOpenPermissionsDialog = (role) => {
    setSelectedRole(role);
    setIsPermissionDialogOpen(true);
    if (role.permissions) {
      setRolePermissions(role.permissions.map((p) => p.name));
    } else {
      setRolePermissions([]);
    }
  };
  const handleTogglePermission = (permissionName) => {
    setRolePermissions((prev) => {
      if (prev.includes(permissionName)) {
        return prev.filter((p) => p !== permissionName);
      } else {
        return [...prev, permissionName];
      }
    });
  };
  const handleSavePermissions = async () => {
    if (!selectedRole) return;
    setIsPermissionsLoading(true);
    router.post(
      `/roles/${selectedRole.id}/sync-permissions`,
      {
        permissions: rolePermissions
      },
      {
        onSuccess: () => {
          setIsPermissionDialogOpen(false);
        },
        onError: (errors2) => {
        },
        onFinish: () => setIsPermissionsLoading(false)
      }
    );
  };
  return /* @__PURE__ */ jsxs(DashboardLayout, { children: [
    /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-2xl md:text-3xl font-bold", children: "Manage Roles" }),
          /* @__PURE__ */ jsx("p", { className: "text-muted-foreground mt-1", children: "View and manage system roles" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex gap-2 w-full sm:w-auto", children: [
          /* @__PURE__ */ jsxs(
            Button,
            {
              variant: "outline",
              onClick: handleRefresh,
              disabled: isLoading,
              children: [
                /* @__PURE__ */ jsx(
                  RefreshCw,
                  {
                    className: `mr-2 h-4 w-4 ${isLoading ? "animate-spin" : ""}`
                  }
                ),
                "Refresh"
              ]
            }
          ),
          hasPermission("role.create") && /* @__PURE__ */ jsxs(
            Button,
            {
              onClick: () => handleOpenDialog(),
              className: "w-full sm:w-auto",
              children: [
                /* @__PURE__ */ jsx(Plus, { className: "mr-2 h-4 w-4" }),
                "Add Role"
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "flex items-center gap-4", children: /* @__PURE__ */ jsxs("div", { className: "relative flex-1", children: [
        /* @__PURE__ */ jsx(Search, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }),
        /* @__PURE__ */ jsx(
          Input,
          {
            placeholder: "Search roles...",
            value: searchQuery,
            onChange: (e) => handleSearchChange(e.target.value),
            className: "pl-9"
          }
        )
      ] }) }),
      /* @__PURE__ */ jsx("div", { className: "hidden md:block", children: /* @__PURE__ */ jsx(ScrollWrapper, { children: /* @__PURE__ */ jsx("div", { className: "rounded-lg border bg-card", children: /* @__PURE__ */ jsxs(Table, { children: [
        /* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
          /* @__PURE__ */ jsx(TableHead, { className: "w-[80px]", children: "SI No" }),
          /* @__PURE__ */ jsx(TableHead, { children: "Role Name" }),
          /* @__PURE__ */ jsx(TableHead, { children: "Created Date" }),
          /* @__PURE__ */ jsx(TableHead, { className: "text-right", children: "Actions" })
        ] }) }),
        /* @__PURE__ */ jsx(TableBody, { children: isLoading ? /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(
          TableCell,
          {
            colSpan: 4,
            className: "text-center py-8",
            children: "Loading roles..."
          }
        ) }) : paginatedRoles.length === 0 ? /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(
          TableCell,
          {
            colSpan: 4,
            className: "text-center py-8 text-muted-foreground",
            children: "No roles found"
          }
        ) }) : paginatedRoles.map((role, index) => /* @__PURE__ */ jsxs(TableRow, { children: [
          /* @__PURE__ */ jsx(TableCell, { children: startIndex + index + 1 }),
          /* @__PURE__ */ jsx(TableCell, { className: "font-medium", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
            role.name,
            role.name === "super-admin" && /* @__PURE__ */ jsx(
              Badge,
              {
                variant: "outline",
                className: "text-xs",
                children: "System"
              }
            )
          ] }) }),
          /* @__PURE__ */ jsx(TableCell, { children: new Date(
            role.created_at
          ).toLocaleDateString() }),
          /* @__PURE__ */ jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxs("div", { className: "flex justify-end gap-2", children: [
            role.name.toLowerCase() !== "super-admin" && role.name.toLowerCase() !== "admin" && role.name.toLowerCase() !== "customer" && hasPermission(
              "role.update"
            ) && /* @__PURE__ */ jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                onClick: () => handleOpenDialog(
                  role
                ),
                children: /* @__PURE__ */ jsx(Pencil, { className: "h-4 w-4" })
              }
            ),
            role.name.toLowerCase() !== "super-admin" && role.name.toLowerCase() !== "customer" && /* @__PURE__ */ jsxs(Fragment, { children: [
              /* @__PURE__ */ jsx(
                Button,
                {
                  variant: "ghost",
                  size: "icon",
                  onClick: () => handleOpenPermissionsDialog(
                    role
                  ),
                  title: "Manage Permissions",
                  children: /* @__PURE__ */ jsx(Shield, { className: "h-4 w-4 text-blue-500" })
                }
              ),
              role.name.toLowerCase() !== "admin" && hasPermission(
                "role.delete"
              ) && /* @__PURE__ */ jsx(
                Button,
                {
                  variant: "ghost",
                  size: "icon",
                  onClick: () => handleOpenDeleteDialog(
                    role
                  ),
                  children: /* @__PURE__ */ jsx(Trash2, { className: "h-4 w-4 text-destructive" })
                }
              )
            ] })
          ] }) })
        ] }, role.id)) })
      ] }) }) }) }),
      /* @__PURE__ */ jsx("div", { className: "md:hidden space-y-4", children: isLoading ? /* @__PURE__ */ jsx("p", { className: "text-center py-4", children: "Loading..." }) : paginatedRoles.map((role) => /* @__PURE__ */ jsx(
        "div",
        {
          className: "bg-card p-4 rounded-lg border space-y-2",
          children: /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-start", children: [
            /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("h3", { className: "font-bold", children: role.name }) }),
            /* @__PURE__ */ jsxs(Badge, { variant: "outline", children: [
              "ID: ",
              role.id
            ] })
          ] })
        },
        role.id
      )) }),
      filteredRoles.length > 0 && /* @__PURE__ */ jsx("div", { className: "sticky bottom-0 bg-background border-t mt-4 pt-4 pb-2 z-10", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 w-full sm:w-auto justify-center sm:justify-start", children: [
          /* @__PURE__ */ jsx("span", { className: "text-xs sm:text-sm text-muted-foreground", children: "Rows per page:" }),
          /* @__PURE__ */ jsxs(
            Select,
            {
              value: itemsPerPage.toString(),
              onValueChange: handleItemsPerPageChange,
              children: [
                /* @__PURE__ */ jsx(SelectTrigger, { className: "w-[70px] h-8", children: /* @__PURE__ */ jsx(SelectValue, {}) }),
                /* @__PURE__ */ jsxs(SelectContent, { children: [
                  /* @__PURE__ */ jsx(SelectItem, { value: "5", children: "5" }),
                  /* @__PURE__ */ jsx(SelectItem, { value: "10", children: "10" }),
                  /* @__PURE__ */ jsx(SelectItem, { value: "20", children: "20" }),
                  /* @__PURE__ */ jsx(SelectItem, { value: "50", children: "50" })
                ] })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 w-full sm:w-auto justify-center sm:justify-end", children: [
          /* @__PURE__ */ jsx("span", { className: "text-xs sm:text-sm text-muted-foreground", children: filteredRoles.length === 0 ? "No results" : `${startIndex + 1}-${Math.min(endIndex, filteredRoles.length)} of ${filteredRoles.length}` }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxs(
              Button,
              {
                variant: "outline",
                size: "icon",
                className: "h-8 w-8",
                onClick: () => setCurrentPage(1),
                disabled: currentPage === 1,
                children: [
                  /* @__PURE__ */ jsx(ChevronLeft, { className: "h-4 w-4" }),
                  /* @__PURE__ */ jsx(ChevronLeft, { className: "h-4 w-4 -ml-2" })
                ]
              }
            ),
            /* @__PURE__ */ jsx(
              Button,
              {
                variant: "outline",
                size: "icon",
                className: "h-8 w-8",
                onClick: () => setCurrentPage(currentPage - 1),
                disabled: currentPage === 1,
                children: /* @__PURE__ */ jsx(ChevronLeft, { className: "h-4 w-4" })
              }
            ),
            /* @__PURE__ */ jsx(
              Button,
              {
                variant: "outline",
                size: "icon",
                className: "h-8 w-8",
                onClick: () => setCurrentPage(currentPage + 1),
                disabled: currentPage === totalPages || totalPages === 0,
                children: /* @__PURE__ */ jsx(ChevronRight, { className: "h-4 w-4" })
              }
            ),
            /* @__PURE__ */ jsxs(
              Button,
              {
                variant: "outline",
                size: "icon",
                className: "h-8 w-8",
                onClick: () => setCurrentPage(totalPages),
                disabled: currentPage === totalPages || totalPages === 0,
                children: [
                  /* @__PURE__ */ jsx(ChevronRight, { className: "h-4 w-4" }),
                  /* @__PURE__ */ jsx(ChevronRight, { className: "h-4 w-4 -ml-2" })
                ]
              }
            )
          ] })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsx(Dialog, { open: isDialogOpen, onOpenChange: setIsDialogOpen, children: /* @__PURE__ */ jsxs(DialogContent, { children: [
      /* @__PURE__ */ jsx(DialogHeader, { children: /* @__PURE__ */ jsx(DialogTitle, { children: selectedRole ? "Edit Role" : "Add New Role" }) }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-4 py-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsx(Label, { htmlFor: "name", children: "Role Name" }),
          /* @__PURE__ */ jsx(
            Input,
            {
              id: "name",
              placeholder: "Enter role name",
              className: errors.name ? "border-destructive italic" : "",
              value: formData.name,
              onChange: (e) => setFormData("name", e.target.value)
            }
          ),
          errors.name && /* @__PURE__ */ jsx("p", { className: "text-xs text-destructive font-bold", children: errors.name })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsx(Label, { htmlFor: "description", children: "Description (Optional)" }),
          /* @__PURE__ */ jsx(
            Textarea,
            {
              id: "description",
              placeholder: "Enter role description",
              value: formData.description,
              onChange: (e) => setFormData("description", e.target.value),
              rows: 4
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxs(DialogFooter, { children: [
        /* @__PURE__ */ jsx(Button, { variant: "outline", onClick: handleCloseDialog, children: "Cancel" }),
        /* @__PURE__ */ jsx(Button, { onClick: handleSubmit, children: selectedRole ? "Update" : "Create" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx(
      AlertDialog,
      {
        open: isDeleteDialogOpen,
        onOpenChange: setIsDeleteDialogOpen,
        children: /* @__PURE__ */ jsxs(AlertDialogContent, { children: [
          /* @__PURE__ */ jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsx(AlertDialogTitle, { children: "Are you sure?" }),
            /* @__PURE__ */ jsxs(AlertDialogDescription, { children: [
              'This will delete the role "',
              selectedRole?.name,
              '". This action cannot be undone.'
            ] })
          ] }),
          /* @__PURE__ */ jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsx(AlertDialogCancel, { children: "Cancel" }),
            /* @__PURE__ */ jsx(AlertDialogAction, { onClick: handleDelete, children: "Delete" })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsx(
      Dialog,
      {
        open: isPermissionDialogOpen,
        onOpenChange: setIsPermissionDialogOpen,
        children: /* @__PURE__ */ jsxs(DialogContent, { className: "sm:max-w-[600px] max-h-[80vh] flex flex-col", children: [
          /* @__PURE__ */ jsx(DialogHeader, { children: /* @__PURE__ */ jsxs(DialogTitle, { children: [
            "Manage Permissions for ",
            selectedRole?.name
          ] }) }),
          /* @__PURE__ */ jsx("div", { className: "flex-1 overflow-y-auto py-4", children: isPermissionsLoading ? /* @__PURE__ */ jsx("div", { className: "flex justify-center items-center py-8", children: /* @__PURE__ */ jsx(RefreshCw, { className: "animate-spin h-6 w-6 text-muted-foreground" }) }) : /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
            allPermissions.map((permission) => /* @__PURE__ */ jsxs(
              "div",
              {
                className: "flex items-center space-x-2 border p-2 rounded hover:bg-muted/50",
                children: [
                  /* @__PURE__ */ jsx(
                    Checkbox,
                    {
                      id: `perm-${permission.id}`,
                      checked: rolePermissions.includes(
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
                      htmlFor: `perm-${permission.id}`,
                      className: "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer w-full",
                      children: permission.name
                    }
                  )
                ]
              },
              permission.id
            )),
            allPermissions.length === 0 && /* @__PURE__ */ jsx("p", { className: "text-muted-foreground col-span-2 text-center", children: "No permissions found in the system." })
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
    ),
    showScrollTop && /* @__PURE__ */ jsx(
      Button,
      {
        onClick: scrollToTop,
        size: "icon",
        className: "fixed bottom-20 right-4 md:hidden z-50 h-12 w-12 rounded-full shadow-lg",
        children: /* @__PURE__ */ jsx(ArrowUp, { className: "h-5 w-5" })
      }
    )
  ] });
}
export {
  Roles as default
};
