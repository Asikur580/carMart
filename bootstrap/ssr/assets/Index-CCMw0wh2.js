import { jsxs, jsx } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { useForm, Head, router } from "@inertiajs/react";
import { D as DashboardLayout } from "./DashboardLayout-BIIecIG7.js";
import { C as Card, a as CardContent } from "./card-Cu2A6tA2.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-C1ooHH3B.js";
import { B as Button, I as Input } from "./button-2vTAXPs7.js";
import { ChevronLeft, ChevronRight, Plus, RefreshCcw, FileDown, Star, Calendar, Check, AlertCircle, X, Plane } from "lucide-react";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-D3ugfHV0.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-BOgEMPGl.js";
import { L as Label } from "./label-CNvk9rvV.js";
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
import "./FlashHandler-Dr8sWV7A.js";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "@radix-ui/react-select";
import "@radix-ui/react-dialog";
import "@radix-ui/react-label";
import "@radix-ui/react-scroll-area";
const STATUS_ICONS = {
  present: /* @__PURE__ */ jsx(Check, { className: "h-4 w-4 text-green-500" }),
  absent: /* @__PURE__ */ jsx(X, { className: "h-4 w-4 text-red-500" }),
  late: /* @__PURE__ */ jsx(AlertCircle, { className: "h-4 w-4 text-yellow-500" }),
  holiday: /* @__PURE__ */ jsx(Star, { className: "h-4 w-4 text-yellow-500 fill-yellow-500" }),
  "half-day": /* @__PURE__ */ jsx(Star, { className: "h-4 w-4 text-red-500 fill-red-500" }),
  "on-leave": /* @__PURE__ */ jsx(Plane, { className: "h-4 w-4 text-orange-500" }),
  "day-off": /* @__PURE__ */ jsx(Calendar, { className: "h-4 w-4 text-gray-400" })
};
const MONTHS = [
  { value: 1, label: "January" },
  { value: 2, label: "February" },
  { value: 3, label: "March" },
  { value: 4, label: "April" },
  { value: 5, label: "May" },
  { value: 6, label: "June" },
  { value: 7, label: "July" },
  { value: 8, label: "August" },
  { value: 9, label: "September" },
  { value: 10, label: "October" },
  { value: 11, label: "November" },
  { value: 12, label: "December" }
];
const YEARS = Array.from({ length: 5 }, (_, i) => (/* @__PURE__ */ new Date()).getFullYear() - 2 + i);
function AttendanceGrid({
  employees,
  selectedMonth,
  selectedYear,
  daysInMonth,
  roles,
  filters,
  monthName
}) {
  useToast();
  const [isMarkDialogOpen, setIsMarkDialogOpen] = useState(false);
  const [markDate, setMarkDate] = useState((/* @__PURE__ */ new Date()).toISOString().split("T")[0]);
  const { data: markData, setData: setMarkData, post: postMark, processing: markProcessing, reset: resetMark } = useForm({
    date: markDate,
    attendances: []
  });
  useEffect(() => {
    if (isMarkDialogOpen) {
      const initial = employees.map((emp) => {
        const dayNum = parseInt(markDate.split("-")[2]);
        const existing = emp.attendance_grid[dayNum];
        return {
          user_id: emp.id,
          status: existing?.status || "present",
          check_in: existing?.check_in || "09:00",
          check_out: existing?.check_out || "18:00"
        };
      });
      setMarkData("attendances", initial);
    }
  }, [isMarkDialogOpen, markDate]);
  const handleFilterChange = (key, value) => {
    router.get(
      route("hrm.attendance.index"),
      { ...filters, [key]: value },
      { preserveState: true, preserveScroll: true }
    );
  };
  const handleMarkAttendance = (e) => {
    e.preventDefault();
    postMark(route("hrm.attendance.store"), {
      onSuccess: () => {
        setIsMarkDialogOpen(false);
        resetMark();
      }
    });
  };
  const getDayName = (day) => {
    const d = new Date(selectedYear, selectedMonth - 1, day);
    return d.toLocaleDateString("en-US", { weekday: "short" }).substring(0, 3);
  };
  return /* @__PURE__ */ jsxs(DashboardLayout, { children: [
    /* @__PURE__ */ jsx(Head, { title: "Attendance Grid" }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row justify-between items-start md:items-center gap-4", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold tracking-tight", children: "Attendance Dashboard" }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Monitor and manage monthly employee attendance records." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsx(Button, { variant: "outline", size: "sm", onClick: () => handleFilterChange("month", selectedMonth === 1 ? 12 : selectedMonth - 1), children: /* @__PURE__ */ jsx(ChevronLeft, { className: "h-4 w-4" }) }),
          /* @__PURE__ */ jsxs("span", { className: "font-semibold px-2", children: [
            monthName,
            " ",
            selectedYear
          ] }),
          /* @__PURE__ */ jsx(Button, { variant: "outline", size: "sm", onClick: () => handleFilterChange("month", selectedMonth === 12 ? 1 : selectedMonth + 1), children: /* @__PURE__ */ jsx(ChevronRight, { className: "h-4 w-4" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-3 bg-card p-4 rounded-lg border shadow-sm", children: [
        /* @__PURE__ */ jsx("div", { className: "w-40", children: /* @__PURE__ */ jsxs(Select, { value: selectedMonth.toString(), onValueChange: (v) => handleFilterChange("month", v), children: [
          /* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Month" }) }),
          /* @__PURE__ */ jsx(SelectContent, { children: MONTHS.map((m) => /* @__PURE__ */ jsx(SelectItem, { value: m.value.toString(), children: m.label }, m.value)) })
        ] }) }),
        /* @__PURE__ */ jsx("div", { className: "w-32", children: /* @__PURE__ */ jsxs(Select, { value: selectedYear.toString(), onValueChange: (v) => handleFilterChange("year", v), children: [
          /* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Year" }) }),
          /* @__PURE__ */ jsx(SelectContent, { children: YEARS.map((y) => /* @__PURE__ */ jsx(SelectItem, { value: y.toString(), children: y }, y)) })
        ] }) }),
        /* @__PURE__ */ jsx("div", { className: "w-48", children: /* @__PURE__ */ jsxs(Select, { value: filters.role_id || "all", onValueChange: (v) => handleFilterChange("role_id", v === "all" ? "" : v), children: [
          /* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Designation" }) }),
          /* @__PURE__ */ jsxs(SelectContent, { children: [
            /* @__PURE__ */ jsx(SelectItem, { value: "all", children: "All Designations" }),
            roles.map((r) => /* @__PURE__ */ jsx(SelectItem, { value: r.id.toString(), children: r.name }, r.id))
          ] })
        ] }) }),
        /* @__PURE__ */ jsx("div", { className: "flex-1" }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxs(Button, { onClick: () => setIsMarkDialogOpen(true), variant: "default", children: [
            /* @__PURE__ */ jsx(Plus, { className: "h-4 w-4 mr-2" }),
            " Mark Attendance"
          ] }),
          /* @__PURE__ */ jsx(Button, { variant: "outline", size: "icon", title: "Refresh", children: /* @__PURE__ */ jsx(RefreshCcw, { className: "h-4 w-4" }) }),
          /* @__PURE__ */ jsx(Button, { variant: "outline", size: "icon", title: "Export PDF", children: /* @__PURE__ */ jsx(FileDown, { className: "h-4 w-4" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-4 text-xs font-medium text-muted-foreground p-2 border-b", children: [
        /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsx(Star, { className: "h-3 w-3 text-yellow-500 fill-yellow-500" }),
          " Holiday"
        ] }),
        /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsx(Calendar, { className: "h-3 w-3 text-gray-400" }),
          " Day Off"
        ] }),
        /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsx(Check, { className: "h-3 w-3 text-green-500" }),
          " Present"
        ] }),
        /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsx(AlertCircle, { className: "h-3 w-3 text-yellow-500" }),
          " Late"
        ] }),
        /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsx(Star, { className: "h-3 w-3 text-red-500 fill-red-500" }),
          " Half Day"
        ] }),
        /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsx(X, { className: "h-3 w-3 text-red-500" }),
          " Absent"
        ] }),
        /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsx(Plane, { className: "h-3 w-3 text-orange-500" }),
          " On Leave"
        ] })
      ] }),
      /* @__PURE__ */ jsx(Card, { className: "overflow-hidden", children: /* @__PURE__ */ jsx(CardContent, { className: "p-0", children: /* @__PURE__ */ jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxs(Table, { className: "border-collapse", children: [
        /* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { className: "bg-muted/50", children: [
          /* @__PURE__ */ jsx(TableHead, { className: "w-12 text-center sticky left-0 z-20 bg-muted/50 border-r", children: "SN" }),
          /* @__PURE__ */ jsx(TableHead, { className: "min-w-[200px] sticky left-12 z-20 bg-muted/50 border-r", children: "Employee" }),
          Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => /* @__PURE__ */ jsxs(TableHead, { className: "w-10 p-0 text-center border-r min-w-[40px]", children: [
            /* @__PURE__ */ jsx("div", { className: "text-[10px] font-bold leading-tight", children: day }),
            /* @__PURE__ */ jsx("div", { className: "text-[8px] uppercase text-muted-foreground", children: getDayName(day) })
          ] }, day)),
          /* @__PURE__ */ jsx(TableHead, { className: "w-16 text-center font-bold", children: "Total" })
        ] }) }),
        /* @__PURE__ */ jsx(TableBody, { children: employees.map((emp, idx) => /* @__PURE__ */ jsxs(TableRow, { className: "hover:bg-muted/30", children: [
          /* @__PURE__ */ jsx(TableCell, { className: "text-center font-mono text-xs sticky left-0 z-10 bg-background border-r", children: idx + 1 }),
          /* @__PURE__ */ jsx(TableCell, { className: "sticky left-12 z-10 bg-background border-r", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col", children: [
            /* @__PURE__ */ jsx("span", { className: "font-semibold text-sm truncate max-w-[150px]", children: emp.name }),
            /* @__PURE__ */ jsx("span", { className: "text-[10px] text-muted-foreground truncate", children: emp.designation })
          ] }) }),
          Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
            const record = emp.attendance_grid[day];
            return /* @__PURE__ */ jsx(TableCell, { className: "p-0 text-center border-r h-12", children: /* @__PURE__ */ jsx("div", { className: "flex items-center justify-center w-full h-full", children: record ? /* @__PURE__ */ jsx("div", { title: `${record.status}${record.check_in ? " (" + record.check_in + ")" : ""}`, children: STATUS_ICONS[record.status] || "-" }) : /* @__PURE__ */ jsx("span", { className: "text-muted-foreground/20 text-[10px]", children: "-" }) }) }, day);
          }),
          /* @__PURE__ */ jsxs(TableCell, { className: "text-center font-bold text-sm bg-muted/10", children: [
            emp.total_present,
            "/",
            daysInMonth
          ] })
        ] }, emp.id)) })
      ] }) }) }) })
    ] }),
    /* @__PURE__ */ jsx(Dialog, { open: isMarkDialogOpen, onOpenChange: setIsMarkDialogOpen, children: /* @__PURE__ */ jsxs(DialogContent, { className: "sm:max-w-[700px] max-h-[90vh] overflow-hidden flex flex-col", children: [
      /* @__PURE__ */ jsx(DialogHeader, { children: /* @__PURE__ */ jsx(DialogTitle, { children: "Mark Attendance" }) }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4 py-4 border-b", children: [
        /* @__PURE__ */ jsx(Label, { className: "font-bold", children: "Date:" }),
        /* @__PURE__ */ jsx(
          Input,
          {
            type: "date",
            className: "w-48",
            value: markDate,
            onChange: (e) => {
              setMarkDate(e.target.value);
              setMarkData("date", e.target.value);
            }
          }
        )
      ] }),
      /* @__PURE__ */ jsx("div", { className: "flex-1 overflow-y-auto py-4", children: /* @__PURE__ */ jsxs(Table, { children: [
        /* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
          /* @__PURE__ */ jsx(TableHead, { children: "Employee" }),
          /* @__PURE__ */ jsx(TableHead, { className: "w-32", children: "Status" }),
          /* @__PURE__ */ jsx(TableHead, { className: "w-24", children: "In" }),
          /* @__PURE__ */ jsx(TableHead, { className: "w-24", children: "Out" })
        ] }) }),
        /* @__PURE__ */ jsx(TableBody, { children: markData.attendances.map((att, i) => {
          const emp = employees.find((e) => e.id === att.user_id);
          return /* @__PURE__ */ jsxs(TableRow, { children: [
            /* @__PURE__ */ jsxs(TableCell, { className: "py-2", children: [
              /* @__PURE__ */ jsx("div", { className: "text-sm font-medium", children: emp?.name }),
              /* @__PURE__ */ jsx("div", { className: "text-[10px] text-muted-foreground", children: emp?.designation })
            ] }),
            /* @__PURE__ */ jsx(TableCell, { className: "py-2", children: /* @__PURE__ */ jsxs(
              Select,
              {
                value: att.status,
                onValueChange: (v) => {
                  const newArr = [...markData.attendances];
                  newArr[i].status = v;
                  setMarkData("attendances", newArr);
                },
                children: [
                  /* @__PURE__ */ jsx(SelectTrigger, { className: "h-8 py-0", children: /* @__PURE__ */ jsx(SelectValue, {}) }),
                  /* @__PURE__ */ jsxs(SelectContent, { children: [
                    /* @__PURE__ */ jsx(SelectItem, { value: "present", children: "Present" }),
                    /* @__PURE__ */ jsx(SelectItem, { value: "absent", children: "Absent" }),
                    /* @__PURE__ */ jsx(SelectItem, { value: "late", children: "Late" }),
                    /* @__PURE__ */ jsx(SelectItem, { value: "holiday", children: "Holiday" }),
                    /* @__PURE__ */ jsx(SelectItem, { value: "half-day", children: "Half Day" }),
                    /* @__PURE__ */ jsx(SelectItem, { value: "on-leave", children: "On Leave" }),
                    /* @__PURE__ */ jsx(SelectItem, { value: "day-off", children: "Day Off" })
                  ] })
                ]
              }
            ) }),
            /* @__PURE__ */ jsx(TableCell, { className: "py-2", children: /* @__PURE__ */ jsx(
              Input,
              {
                type: "time",
                className: "h-8 px-1",
                value: att.check_in,
                onChange: (e) => {
                  const newArr = [...markData.attendances];
                  newArr[i].check_in = e.target.value;
                  setMarkData("attendances", newArr);
                },
                disabled: ["absent", "holiday", "day-off", "on-leave"].includes(att.status)
              }
            ) }),
            /* @__PURE__ */ jsx(TableCell, { className: "py-2", children: /* @__PURE__ */ jsx(
              Input,
              {
                type: "time",
                className: "h-8 px-1",
                value: att.check_out,
                onChange: (e) => {
                  const newArr = [...markData.attendances];
                  newArr[i].check_out = e.target.value;
                  setMarkData("attendances", newArr);
                },
                disabled: ["absent", "holiday", "day-off", "on-leave"].includes(att.status)
              }
            ) })
          ] }, att.user_id);
        }) })
      ] }) }),
      /* @__PURE__ */ jsxs(DialogFooter, { className: "pt-4 border-t", children: [
        /* @__PURE__ */ jsx(Button, { variant: "outline", onClick: () => setIsMarkDialogOpen(false), children: "Cancel" }),
        /* @__PURE__ */ jsx(Button, { onClick: handleMarkAttendance, disabled: markProcessing, children: markProcessing ? "Saving..." : "Save Attendance" })
      ] })
    ] }) })
  ] });
}
export {
  AttendanceGrid as default
};
