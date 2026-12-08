import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { D as DashboardLayout } from "./DashboardLayout-BpoGp2h7.js";
import { B as Button, I as Input } from "./button-2vTAXPs7.js";
import { router } from "@inertiajs/react";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-C1ooHH3B.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-BOgEMPGl.js";
import { A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-5d5lxv_x.js";
import { L as Label } from "./label-CNvk9rvV.js";
import { Key, Tag, Calendar, Pencil, Trash2, RefreshCw, Plus, Search, ChevronLeft, ChevronRight, ArrowUp } from "lucide-react";
import { u as useToast } from "./use-toast-CULJV9c_.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-D3ugfHV0.js";
import { C as Card, a as CardContent } from "./card-Cu2A6tA2.js";
import { B as Badge } from "./badge-B8ph6SKh.js";
import { u as useAuth } from "./useAuth-BNR2KP9l.js";
import "../ssr.js";
import "react-dom/server";
import "@inertiajs/react/server";
import "@tanstack/react-query";
import "@radix-ui/react-tooltip";
import "clsx";
import "tailwind-merge";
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
import "@radix-ui/react-select";
import "axios";
const PermissionCard = ({
  permission,
  onEdit,
  onDelete
}) => {
  return /* @__PURE__ */ jsx(Card, { className: "mb-4", children: /* @__PURE__ */ jsx(CardContent, { className: "pt-6", children: /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3", children: [
      /* @__PURE__ */ jsx(Key, { className: "h-5 w-5 text-primary mt-0.5" }),
      /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
        /* @__PURE__ */ jsx("h3", { className: "font-semibold text-lg font-mono", children: permission.name }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mt-1", children: permission.description })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsx(Tag, { className: "h-4 w-4 text-muted-foreground" }),
        /* @__PURE__ */ jsx(Badge, { variant: "secondary", children: permission.category })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1 text-sm text-muted-foreground", children: [
        /* @__PURE__ */ jsx(Calendar, { className: "h-4 w-4" }),
        /* @__PURE__ */ jsx("span", { children: permission.createdAt })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-2 pt-2", children: [
      /* @__PURE__ */ jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          onClick: () => onEdit(permission),
          className: "w-full",
          children: [
            /* @__PURE__ */ jsx(Pencil, { className: "h-4 w-4 mr-1" }),
            "Edit"
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          onClick: () => onDelete(permission),
          className: "w-full text-destructive hover:text-destructive",
          children: [
            /* @__PURE__ */ jsx(Trash2, { className: "h-4 w-4 mr-1" }),
            "Delete"
          ]
        }
      )
    ] })
  ] }) }) });
};
function Permissions({
  initialPermissions,
  filters
}) {
  const processPermissions = (data) => {
    return data.map((perm) => {
      const parts = perm.name.split(/[_-]/);
      const category = parts.length > 1 ? parts[parts.length - 1] : "General";
      return {
        ...perm,
        category: category.charAt(0).toUpperCase() + category.slice(1)
      };
    });
  };
  const [permissions, setPermissions] = useState(
    initialPermissions ? processPermissions(initialPermissions) : []
  );
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState(filters?.search || "");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedPermission, setSelectedPermission] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: ""
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [showScrollTop, setShowScrollTop] = useState(false);
  useToast();
  const { user } = useAuth();
  const hasPermission = (permission) => {
    return user?.permissions?.includes(permission) || false;
  };
  const handleRefresh = () => {
    router.reload({
      onStart: () => setIsLoading(true),
      onFinish: () => setIsLoading(false)
    });
  };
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
  const filteredPermissions = permissions.filter(
    (permission) => permission.name.toLowerCase().includes(searchQuery.toLowerCase()) || permission.description && permission.description.toLowerCase().includes(searchQuery.toLowerCase()) || permission.category && permission.category.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const totalPages = Math.ceil(filteredPermissions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedPermissions = filteredPermissions.slice(
    startIndex,
    endIndex
  );
  const handleSearchChange = (value) => {
    setSearchQuery(value);
    router.get(
      "/permissions",
      { search: value },
      { preserveState: true, replace: true }
    );
    setCurrentPage(1);
  };
  const handleItemsPerPageChange = (value) => {
    setItemsPerPage(parseInt(value));
    setCurrentPage(1);
  };
  const handleOpenDialog = (permission) => {
    if (permission) {
      setSelectedPermission(permission);
      setFormData({
        name: permission.name,
        description: permission.description || "",
        category: permission.category || ""
      });
      setIsDialogOpen(true);
    } else {
      setFormData({
        name: "",
        description: "",
        category: ""
      });
      setIsDialogOpen(true);
    }
  };
  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setSelectedPermission(null);
    setFormData({
      name: "",
      description: "",
      category: ""
    });
  };
  const handleSubmit = async () => {
    const requiredPermission = selectedPermission ? "permission.update" : "permission.create";
    if (!hasPermission(requiredPermission)) {
      return;
    }
    if (!formData.name.trim()) {
      return;
    }
    setIsLoading(true);
    if (selectedPermission) {
      router.put(
        `/permissions/${selectedPermission.id}`,
        {
          name: formData.name
        },
        {
          onSuccess: () => {
            handleCloseDialog();
          },
          onError: (errors) => {
          },
          onFinish: () => setIsLoading(false)
        }
      );
    } else {
      router.post(
        "/permissions",
        {
          name: formData.name
        },
        {
          onSuccess: () => {
            handleCloseDialog();
          },
          onError: (errors) => {
          },
          onFinish: () => setIsLoading(false)
        }
      );
    }
  };
  const handleOpenDeleteDialog = (permission) => {
    setSelectedPermission(permission);
    setIsDeleteDialogOpen(true);
  };
  const handleDelete = async () => {
    if (!hasPermission("permission.delete")) {
      setIsDeleteDialogOpen(false);
      return;
    }
    if (!selectedPermission) return;
    setIsLoading(true);
    router.delete(`/permissions/${selectedPermission.id}`, {
      onSuccess: () => {
        setIsDeleteDialogOpen(false);
        setSelectedPermission(null);
      },
      onError: (errors) => {
      },
      onFinish: () => setIsLoading(false)
    });
  };
  useEffect(() => {
    if (initialPermissions) {
      setPermissions(processPermissions(initialPermissions));
    }
  }, [initialPermissions]);
  return /* @__PURE__ */ jsxs(DashboardLayout, { children: [
    /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-2xl md:text-3xl font-bold", children: "Manage Permissions" }),
          /* @__PURE__ */ jsx("p", { className: "text-muted-foreground mt-1", children: "View system permissions" })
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
          hasPermission("permission.create") && /* @__PURE__ */ jsxs(
            Button,
            {
              onClick: () => handleOpenDialog(),
              className: "w-full sm:w-auto",
              children: [
                /* @__PURE__ */ jsx(Plus, { className: "mr-2 h-4 w-4" }),
                "Add Permission"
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
            placeholder: "Search permissions...",
            value: searchQuery,
            onChange: (e) => handleSearchChange(e.target.value),
            className: "pl-9"
          }
        )
      ] }) }),
      /* @__PURE__ */ jsx("div", { className: "md:hidden space-y-4", children: isLoading ? /* @__PURE__ */ jsx("p", { className: "text-center py-4", children: "Loading..." }) : paginatedPermissions.length === 0 ? /* @__PURE__ */ jsx("p", { className: "text-center py-8 text-muted-foreground", children: "No permissions found" }) : paginatedPermissions.map((permission) => /* @__PURE__ */ jsx(
        PermissionCard,
        {
          permission,
          onEdit: () => handleOpenDialog(permission),
          onDelete: () => handleOpenDeleteDialog(permission)
        },
        permission.id
      )) }),
      /* @__PURE__ */ jsx("div", { className: "hidden md:block rounded-lg border bg-card", children: /* @__PURE__ */ jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxs(Table, { children: [
        /* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
          /* @__PURE__ */ jsx(TableHead, { className: "w-[80px]", children: "SI No" }),
          /* @__PURE__ */ jsx(TableHead, { children: "Permission Name" }),
          /* @__PURE__ */ jsx(TableHead, { children: "Created Date" }),
          /* @__PURE__ */ jsx(TableHead, { className: "text-right", children: "Actions" })
        ] }) }),
        /* @__PURE__ */ jsx(TableBody, { children: isLoading ? /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(
          TableCell,
          {
            colSpan: 4,
            className: "text-center py-8",
            children: "Loading permissions..."
          }
        ) }) : paginatedPermissions.length === 0 ? /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(
          TableCell,
          {
            colSpan: 4,
            className: "text-center py-8 text-muted-foreground",
            children: "No permissions found"
          }
        ) }) : paginatedPermissions.map(
          (permission, index) => /* @__PURE__ */ jsxs(TableRow, { children: [
            /* @__PURE__ */ jsx(TableCell, { children: startIndex + index + 1 }),
            /* @__PURE__ */ jsx(TableCell, { className: "font-medium font-mono text-sm", children: permission.name }),
            /* @__PURE__ */ jsx(TableCell, { children: new Date(
              permission.created_at
            ).toLocaleDateString() }),
            /* @__PURE__ */ jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxs("div", { className: "flex justify-end gap-2", children: [
              hasPermission(
                "permission.update"
              ) && /* @__PURE__ */ jsx(
                Button,
                {
                  variant: "ghost",
                  size: "icon",
                  onClick: () => handleOpenDialog(
                    permission
                  ),
                  children: /* @__PURE__ */ jsx(Pencil, { className: "h-4 w-4" })
                }
              ),
              hasPermission(
                "permission.delete"
              ) && /* @__PURE__ */ jsx(
                Button,
                {
                  variant: "ghost",
                  size: "icon",
                  onClick: () => handleOpenDeleteDialog(
                    permission
                  ),
                  children: /* @__PURE__ */ jsx(Trash2, { className: "h-4 w-4 text-destructive" })
                }
              )
            ] }) })
          ] }, permission.id)
        ) })
      ] }) }) }),
      filteredPermissions.length > 0 && /* @__PURE__ */ jsx("div", { className: "sticky bottom-0 bg-background border-t mt-4 pt-4 pb-2 z-10", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row items-center justify-between gap-4", children: [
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
          /* @__PURE__ */ jsx("span", { className: "text-xs sm:text-sm text-muted-foreground", children: filteredPermissions.length === 0 ? "No results" : `${startIndex + 1}-${Math.min(endIndex, filteredPermissions.length)} of ${filteredPermissions.length}` }),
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
    /* @__PURE__ */ jsx(Dialog, { open: isDialogOpen, onOpenChange: setIsDialogOpen, children: /* @__PURE__ */ jsxs(DialogContent, { className: "sm:max-w-[425px]", children: [
      /* @__PURE__ */ jsx(DialogHeader, { children: /* @__PURE__ */ jsx(DialogTitle, { children: selectedPermission ? "Edit Permission" : "Add New Permission" }) }),
      /* @__PURE__ */ jsx("div", { className: "grid gap-4 py-4", children: /* @__PURE__ */ jsxs("div", { className: "grid items-center gap-4", children: [
        /* @__PURE__ */ jsx(Label, { htmlFor: "name", className: "text-left", children: "Permission Name" }),
        /* @__PURE__ */ jsx(
          Input,
          {
            id: "name",
            value: formData.name,
            onChange: (e) => setFormData({
              ...formData,
              name: e.target.value
            }),
            placeholder: "e.g. permission.add",
            className: "col-span-3"
          }
        )
      ] }) }),
      /* @__PURE__ */ jsxs(DialogFooter, { children: [
        /* @__PURE__ */ jsx(Button, { variant: "outline", onClick: handleCloseDialog, children: "Cancel" }),
        /* @__PURE__ */ jsx(Button, { onClick: handleSubmit, disabled: isLoading, children: isLoading ? /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx(RefreshCw, { className: "mr-2 h-4 w-4 animate-spin" }),
          "Saving..."
        ] }) : "Save Changes" })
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
              "This action cannot be undone. This will permanently delete the permission",
              /* @__PURE__ */ jsxs("span", { className: "font-semibold px-1", children: [
                '"',
                selectedPermission?.name,
                '"'
              ] }),
              "from the system."
            ] })
          ] }),
          /* @__PURE__ */ jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsx(AlertDialogCancel, { disabled: isLoading, children: "Cancel" }),
            /* @__PURE__ */ jsx(
              AlertDialogAction,
              {
                onClick: (e) => {
                  e.preventDefault();
                  handleDelete();
                },
                className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                disabled: isLoading,
                children: isLoading ? "Deleting..." : "Delete"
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
  Permissions as default
};
