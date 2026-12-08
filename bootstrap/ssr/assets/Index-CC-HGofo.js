import { jsxs, jsx } from "react/jsx-runtime";
import { useState } from "react";
import { useForm, Head, router } from "@inertiajs/react";
import { D as DashboardLayout } from "./DashboardLayout-BpoGp2h7.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-Cu2A6tA2.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-C1ooHH3B.js";
import { B as Badge } from "./badge-B8ph6SKh.js";
import { B as Button, I as Input } from "./button-2vTAXPs7.js";
import { Plus, CheckCircle, XCircle } from "lucide-react";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-BOgEMPGl.js";
import { L as Label } from "./label-CNvk9rvV.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-D3ugfHV0.js";
import { T as Textarea } from "./textarea-CG14nmNL.js";
import { u as useToast } from "./use-toast-CULJV9c_.js";
import "../ssr.js";
import "react-dom/server";
import "@inertiajs/react/server";
import "@tanstack/react-query";
import "@radix-ui/react-tooltip";
import "clsx";
import "tailwind-merge";
import "@radix-ui/react-collapsible";
import "./useAuth-BNR2KP9l.js";
import "axios";
import "./FlashHandler-BtZAzn05.js";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
import "class-variance-authority";
import "@radix-ui/react-slot";
import "@radix-ui/react-dialog";
import "@radix-ui/react-label";
import "@radix-ui/react-select";
import "@radix-ui/react-scroll-area";
function LeaveRequests({ leaves, filters, canManage }) {
  useToast();
  const [isApplyDialogOpen, setIsApplyDialogOpen] = useState(false);
  const { data, setData, post, processing, reset, errors } = useForm({
    type: "casual",
    start_date: "",
    end_date: "",
    reason: ""
  });
  const handleApplySubmit = (e) => {
    e.preventDefault();
    post(route("hrm.leaves.store"), {
      onSuccess: () => {
        setIsApplyDialogOpen(false);
        reset();
      }
    });
  };
  const updateStatus = (id, status) => {
    router.patch(route("hrm.leaves.status", id), { status }, {
      preserveScroll: true,
      onSuccess: () => {
      }
    });
  };
  const getStatusBadge = (status) => {
    switch (status) {
      case "approved":
        return /* @__PURE__ */ jsx(Badge, { className: "bg-green-500", children: "Approved" });
      case "rejected":
        return /* @__PURE__ */ jsx(Badge, { variant: "destructive", children: "Rejected" });
      default:
        return /* @__PURE__ */ jsx(Badge, { variant: "secondary", className: "bg-yellow-100 text-yellow-800", children: "Pending" });
    }
  };
  return /* @__PURE__ */ jsxs(DashboardLayout, { children: [
    /* @__PURE__ */ jsx(Head, { title: "Leave Management" }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-2xl md:text-3xl font-bold", children: "Leave Requests" }),
          /* @__PURE__ */ jsx("p", { className: "text-muted-foreground mt-2", children: "Manage and view your leave history." })
        ] }),
        /* @__PURE__ */ jsxs(Button, { onClick: () => setIsApplyDialogOpen(true), children: [
          /* @__PURE__ */ jsx(Plus, { className: "mr-2 h-4 w-4" }),
          " Apply for Leave"
        ] })
      ] }),
      /* @__PURE__ */ jsxs(Card, { children: [
        /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, { children: "Leave History" }) }),
        /* @__PURE__ */ jsxs(CardContent, { children: [
          /* @__PURE__ */ jsx("div", { className: "rounded-md border overflow-x-auto", children: /* @__PURE__ */ jsxs(Table, { children: [
            /* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
              /* @__PURE__ */ jsx(TableHead, { children: "Employee" }),
              /* @__PURE__ */ jsx(TableHead, { children: "Type" }),
              /* @__PURE__ */ jsx(TableHead, { children: "Duration" }),
              /* @__PURE__ */ jsx(TableHead, { children: "Reason" }),
              /* @__PURE__ */ jsx(TableHead, { children: "Status" }),
              canManage && /* @__PURE__ */ jsx(TableHead, { className: "text-right", children: "Actions" })
            ] }) }),
            /* @__PURE__ */ jsx(TableBody, { children: leaves.data.length > 0 ? leaves.data.map((leave) => /* @__PURE__ */ jsxs(TableRow, { children: [
              /* @__PURE__ */ jsx(TableCell, { className: "font-medium", children: leave.user?.name || "Unknown" }),
              /* @__PURE__ */ jsx(TableCell, { className: "capitalize", children: leave.type }),
              /* @__PURE__ */ jsxs(TableCell, { children: [
                new Date(leave.start_date).toLocaleDateString(),
                " - ",
                new Date(leave.end_date).toLocaleDateString()
              ] }),
              /* @__PURE__ */ jsx(TableCell, { className: "max-w-[200px] truncate", title: leave.reason, children: leave.reason || "-" }),
              /* @__PURE__ */ jsx(TableCell, { children: getStatusBadge(leave.status) }),
              canManage && /* @__PURE__ */ jsx(TableCell, { className: "text-right", children: leave.status === "pending" && /* @__PURE__ */ jsxs("div", { className: "flex justify-end gap-2", children: [
                /* @__PURE__ */ jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "icon",
                    className: "text-green-600 border-green-200 hover:bg-green-50 hover:text-green-700",
                    onClick: () => updateStatus(leave.id, "approved"),
                    title: "Approve",
                    children: /* @__PURE__ */ jsx(CheckCircle, { className: "h-4 w-4" })
                  }
                ),
                /* @__PURE__ */ jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "icon",
                    className: "text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700",
                    onClick: () => updateStatus(leave.id, "rejected"),
                    title: "Reject",
                    children: /* @__PURE__ */ jsx(XCircle, { className: "h-4 w-4" })
                  }
                )
              ] }) })
            ] }, leave.id)) : /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(TableCell, { colSpan: canManage ? 6 : 5, className: "text-center h-24 text-muted-foreground", children: "No leave requests found." }) }) })
          ] }) }),
          leaves?.meta?.last_page > 1 && /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mt-6", children: [
            /* @__PURE__ */ jsxs("div", { className: "text-sm text-muted-foreground", children: [
              "Showing ",
              leaves.meta.from || 0,
              " to ",
              leaves.meta.to || 0,
              " of ",
              leaves.meta.total,
              " entries"
            ] }),
            /* @__PURE__ */ jsx("div", { className: "flex gap-2", children: leaves.links.map((link, i) => {
              let label = link.label;
              if (label.includes("&laquo;")) label = "«";
              if (label.includes("&raquo;")) label = "»";
              return /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: () => {
                    if (link.url) router.visit(link.url, { preserveScroll: true });
                  },
                  disabled: !link.url || link.active,
                  className: `px-3 py-1 text-sm border rounded hover:bg-muted ${link.active ? "bg-primary text-primary-foreground border-primary" : ""} ${!link.url ? "opacity-50 cursor-not-allowed" : ""}`,
                  dangerouslySetInnerHTML: { __html: label }
                },
                i
              );
            }) })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Dialog, { open: isApplyDialogOpen, onOpenChange: setIsApplyDialogOpen, children: /* @__PURE__ */ jsxs(DialogContent, { className: "sm:max-w-[500px]", children: [
      /* @__PURE__ */ jsx(DialogHeader, { children: /* @__PURE__ */ jsx(DialogTitle, { children: "Apply for Leave" }) }),
      /* @__PURE__ */ jsxs("form", { onSubmit: handleApplySubmit, className: "space-y-4 py-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsx(Label, { children: "Leave Type *" }),
          /* @__PURE__ */ jsxs(Select, { value: data.type, onValueChange: (v) => setData("type", v), required: true, children: [
            /* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Select Type" }) }),
            /* @__PURE__ */ jsxs(SelectContent, { children: [
              /* @__PURE__ */ jsx(SelectItem, { value: "casual", children: "Casual Leave" }),
              /* @__PURE__ */ jsx(SelectItem, { value: "sick", children: "Sick Leave" }),
              /* @__PURE__ */ jsx(SelectItem, { value: "annual", children: "Annual Leave" })
            ] })
          ] }),
          errors.type && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.type })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx(Label, { children: "Start Date *" }),
            /* @__PURE__ */ jsx(Input, { type: "date", value: data.start_date, onChange: (e) => setData("start_date", e.target.value), required: true }),
            errors.start_date && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.start_date })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx(Label, { children: "End Date *" }),
            /* @__PURE__ */ jsx(Input, { type: "date", value: data.end_date, onChange: (e) => setData("end_date", e.target.value), required: true }),
            errors.end_date && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.end_date })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsx(Label, { children: "Reason (Optional)" }),
          /* @__PURE__ */ jsx(
            Textarea,
            {
              placeholder: "Why do you need this leave?",
              value: data.reason,
              onChange: (e) => setData("reason", e.target.value)
            }
          )
        ] }),
        /* @__PURE__ */ jsxs(DialogFooter, { className: "pt-4", children: [
          /* @__PURE__ */ jsx(Button, { type: "button", variant: "outline", onClick: () => setIsApplyDialogOpen(false), children: "Cancel" }),
          /* @__PURE__ */ jsx(Button, { type: "submit", disabled: processing, children: processing ? "Submitting..." : "Submit Application" })
        ] })
      ] })
    ] }) })
  ] });
}
export {
  LeaveRequests as default
};
