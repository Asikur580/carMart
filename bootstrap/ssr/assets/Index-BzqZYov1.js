import { jsxs, jsx } from "react/jsx-runtime";
import { useState } from "react";
import { useForm, Head, router } from "@inertiajs/react";
import { D as DashboardLayout } from "./DashboardLayout-BIIecIG7.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-Cu2A6tA2.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-C1ooHH3B.js";
import { B as Badge } from "./badge-B8ph6SKh.js";
import { B as Button, I as Input } from "./button-2vTAXPs7.js";
import { Calculator, CheckCircle, Printer } from "lucide-react";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-BOgEMPGl.js";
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
import "class-variance-authority";
import "@radix-ui/react-slot";
import "@radix-ui/react-dialog";
import "@radix-ui/react-scroll-area";
function PayrollIndex({ salaries, selectedMonth }) {
  useToast();
  const [month, setMonth] = useState(selectedMonth);
  const [isGenerateDialogOpen, setIsGenerateDialogOpen] = useState(false);
  const [selectedSlip, setSelectedSlip] = useState(null);
  const { post, processing } = useForm({
    month_year: month
  });
  const handleMonthChange = (e) => {
    const newMonth = e.target.value;
    setMonth(newMonth);
    router.get(route("hrm.payroll.index"), { month_year: newMonth }, { preserveState: true });
  };
  const handleGenerate = (e) => {
    e.preventDefault();
    post(route("hrm.payroll.generate"), {
      onSuccess: () => {
        setIsGenerateDialogOpen(false);
      }
    });
  };
  const markAsPaid = (id) => {
    router.patch(route("hrm.payroll.status", id), { status: "paid" }, {
      preserveScroll: true,
      onSuccess: () => {
      }
    });
  };
  const viewSlip = (salary) => {
    setSelectedSlip(salary);
  };
  const handlePrint = () => {
    window.print();
  };
  return /* @__PURE__ */ jsxs(DashboardLayout, { children: [
    /* @__PURE__ */ jsx(Head, { title: "Payroll Management" }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row justify-between items-start md:items-center gap-4", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-2xl md:text-3xl font-bold", children: "Payroll & Salaries" }),
          /* @__PURE__ */ jsx("p", { className: "text-muted-foreground mt-2", children: "Generate and manage monthly employee salaries." })
        ] }),
        /* @__PURE__ */ jsxs(Button, { onClick: () => setIsGenerateDialogOpen(true), children: [
          /* @__PURE__ */ jsx(Calculator, { className: "mr-2 h-4 w-4" }),
          " Generate Payroll"
        ] })
      ] }),
      /* @__PURE__ */ jsxs(Card, { children: [
        /* @__PURE__ */ jsxs(CardHeader, { className: "flex flex-col md:flex-row justify-between md:items-center space-y-2 md:space-y-0", children: [
          /* @__PURE__ */ jsx(CardTitle, { children: "Salary Statements" }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx("span", { className: "text-sm font-medium text-muted-foreground", children: "Select Month:" }),
            /* @__PURE__ */ jsx(
              Input,
              {
                type: "month",
                value: month,
                onChange: handleMonthChange,
                className: "w-auto"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsx("div", { className: "rounded-md border overflow-x-auto", children: /* @__PURE__ */ jsxs(Table, { children: [
          /* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
            /* @__PURE__ */ jsx(TableHead, { children: "Employee" }),
            /* @__PURE__ */ jsx(TableHead, { className: "text-right", children: "Base Salary" }),
            /* @__PURE__ */ jsx(TableHead, { className: "text-right text-red-500", children: "Deduction (Absence)" }),
            /* @__PURE__ */ jsx(TableHead, { className: "text-right text-green-500", children: "Bonus" }),
            /* @__PURE__ */ jsx(TableHead, { className: "text-right font-bold", children: "Net Salary" }),
            /* @__PURE__ */ jsx(TableHead, { children: "Status" }),
            /* @__PURE__ */ jsx(TableHead, { className: "text-right", children: "Actions" })
          ] }) }),
          /* @__PURE__ */ jsx(TableBody, { children: salaries.length > 0 ? salaries.map((salary) => /* @__PURE__ */ jsxs(TableRow, { children: [
            /* @__PURE__ */ jsxs(TableCell, { children: [
              /* @__PURE__ */ jsx("p", { className: "font-medium", children: salary.user_name }),
              /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground", children: salary.user_email })
            ] }),
            /* @__PURE__ */ jsxs(TableCell, { className: "text-right", children: [
              "৳",
              Number(salary.base_salary).toFixed(2)
            ] }),
            /* @__PURE__ */ jsxs(TableCell, { className: "text-right text-red-500", children: [
              "-৳",
              Number(salary.deduction).toFixed(2)
            ] }),
            /* @__PURE__ */ jsxs(TableCell, { className: "text-right text-green-500", children: [
              "+৳",
              Number(salary.bonus).toFixed(2)
            ] }),
            /* @__PURE__ */ jsxs(TableCell, { className: "text-right font-bold", children: [
              "৳",
              Number(salary.net_salary).toFixed(2)
            ] }),
            /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(Badge, { variant: salary.status === "paid" ? "default" : "secondary", className: salary.status === "paid" ? "bg-green-500" : "bg-yellow-100 text-yellow-800", children: salary.status === "paid" ? "Paid" : "Pending" }) }),
            /* @__PURE__ */ jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxs("div", { className: "flex justify-end gap-2", children: [
              salary.status === "pending" && /* @__PURE__ */ jsxs(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  className: "text-green-600 border-green-200 hover:bg-green-50",
                  onClick: () => markAsPaid(salary.id),
                  children: [
                    /* @__PURE__ */ jsx(CheckCircle, { className: "h-4 w-4 mr-1" }),
                    " Pay"
                  ]
                }
              ),
              /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "sm", onClick: () => viewSlip(salary), children: /* @__PURE__ */ jsx(Printer, { className: "h-4 w-4" }) })
            ] }) })
          ] }, salary.id)) : /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsxs(TableCell, { colSpan: 7, className: "text-center h-24 text-muted-foreground", children: [
            "No payroll data found for ",
            month,
            ". Generate payroll to view records."
          ] }) }) })
        ] }) }) })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Dialog, { open: isGenerateDialogOpen, onOpenChange: setIsGenerateDialogOpen, children: /* @__PURE__ */ jsxs(DialogContent, { className: "sm:max-w-[400px]", children: [
      /* @__PURE__ */ jsx(DialogHeader, { children: /* @__PURE__ */ jsx(DialogTitle, { children: "Generate Payroll" }) }),
      /* @__PURE__ */ jsxs("form", { onSubmit: handleGenerate, children: [
        /* @__PURE__ */ jsxs("div", { className: "py-6 space-y-4", children: [
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "This will extract base salaries and calculate absentee deductions based on the attendance logs for the selected month to generate net salaries." }),
          /* @__PURE__ */ jsx(
            Input,
            {
              type: "month",
              value: month,
              readOnly: true,
              disabled: true,
              className: "bg-muted font-bold text-center"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs(DialogFooter, { children: [
          /* @__PURE__ */ jsx(Button, { type: "button", variant: "outline", onClick: () => setIsGenerateDialogOpen(false), children: "Cancel" }),
          /* @__PURE__ */ jsx(Button, { type: "submit", disabled: processing, children: processing ? "Generating..." : "Confirm Generation" })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx(Dialog, { open: !!selectedSlip, onOpenChange: () => setSelectedSlip(null), children: /* @__PURE__ */ jsxs(DialogContent, { className: "sm:max-w-[500px]", children: [
      /* @__PURE__ */ jsx(DialogHeader, { className: "print:hidden", children: /* @__PURE__ */ jsx(DialogTitle, { children: "Salary Slip" }) }),
      selectedSlip && /* @__PURE__ */ jsxs("div", { className: "p-6 border rounded-lg m-2 bg-white text-black", id: "print-area", children: [
        /* @__PURE__ */ jsxs("div", { className: "text-center mb-6 border-b pb-4", children: [
          /* @__PURE__ */ jsx("h2", { className: "text-2xl font-bold", children: "SALARY SLIP" }),
          /* @__PURE__ */ jsxs("p", { className: "text-sm text-gray-500", children: [
            "For the month of: ",
            /* @__PURE__ */ jsx("strong", { children: month })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-4 mb-6 text-sm", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("p", { className: "text-gray-500", children: "Employee Name:" }),
            /* @__PURE__ */ jsx("p", { className: "font-semibold text-lg", children: selectedSlip.user_name })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("p", { className: "text-gray-500", children: "Status:" }),
            /* @__PURE__ */ jsx("p", { className: `font-semibold ${selectedSlip.status === "paid" ? "text-green-600" : "text-yellow-600"}`, children: selectedSlip.status.toUpperCase() })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("table", { className: "w-full text-sm mb-6 border-collapse", children: [
          /* @__PURE__ */ jsxs("tbody", { children: [
            /* @__PURE__ */ jsxs("tr", { className: "border-b", children: [
              /* @__PURE__ */ jsx("td", { className: "py-2", children: "Base Salary" }),
              /* @__PURE__ */ jsxs("td", { className: "py-2 text-right", children: [
                "৳",
                Number(selectedSlip.base_salary).toFixed(2)
              ] })
            ] }),
            /* @__PURE__ */ jsxs("tr", { className: "border-b", children: [
              /* @__PURE__ */ jsx("td", { className: "py-2", children: "Bonus/Additions" }),
              /* @__PURE__ */ jsxs("td", { className: "py-2 text-right text-green-600", children: [
                "+ ৳",
                Number(selectedSlip.bonus).toFixed(2)
              ] })
            ] }),
            /* @__PURE__ */ jsxs("tr", { className: "border-b", children: [
              /* @__PURE__ */ jsx("td", { className: "py-2", children: "Absence Deductions" }),
              /* @__PURE__ */ jsxs("td", { className: "py-2 text-right text-red-600", children: [
                "- ৳",
                Number(selectedSlip.deduction).toFixed(2)
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsx("tfoot", { children: /* @__PURE__ */ jsxs("tr", { className: "bg-gray-50 font-bold border-b-2 border-black", children: [
            /* @__PURE__ */ jsx("td", { className: "py-3 px-2", children: "Net Salary" }),
            /* @__PURE__ */ jsxs("td", { className: "py-3 px-2 text-right text-lg", children: [
              "৳",
              Number(selectedSlip.net_salary).toFixed(2)
            ] })
          ] }) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "text-center text-xs text-gray-400 mt-8", children: /* @__PURE__ */ jsx("p", { children: "This is a computer generated document. No signature is required." }) })
      ] }),
      /* @__PURE__ */ jsxs(DialogFooter, { className: "print:hidden", children: [
        /* @__PURE__ */ jsx(Button, { variant: "outline", onClick: () => setSelectedSlip(null), children: "Close" }),
        /* @__PURE__ */ jsxs(Button, { onClick: handlePrint, children: [
          /* @__PURE__ */ jsx(Printer, { className: "mr-2 h-4 w-4" }),
          " Print Document"
        ] })
      ] }),
      /* @__PURE__ */ jsx("style", { dangerouslySetInnerHTML: { __html: `
                        @media print {
                            body * {
                                visibility: hidden;
                            }
                            #print-area, #print-area * {
                                visibility: visible;
                            }
                            #print-area {
                                position: absolute;
                                left: 0;
                                top: 0;
                                width: 100%;
                            }
                        }
                    ` } })
    ] }) })
  ] });
}
export {
  PayrollIndex as default
};
