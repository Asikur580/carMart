import { jsxs, jsx } from "react/jsx-runtime";
import { useState } from "react";
import { Head, router } from "@inertiajs/react";
import { D as DashboardLayout } from "./DashboardLayout-BpoGp2h7.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-Cu2A6tA2.js";
import { I as Input, B as Button } from "./button-2vTAXPs7.js";
import { L as Label } from "./label-CNvk9rvV.js";
import { DollarSign, TrendingUp, ShoppingCart, FileText, Table } from "lucide-react";
import { ResponsiveContainer, AreaChart, CartesianGrid, XAxis, YAxis, Tooltip, Area, PieChart, Pie, Cell } from "recharts";
import { T as Table$1, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-C1ooHH3B.js";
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
import "./use-toast-CULJV9c_.js";
import "@radix-ui/react-scroll-area";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "@radix-ui/react-label";
const COLORS = ["hsl(var(--primary))", "hsl(var(--chart-2))"];
function ReportsIndex({ summary, source_report, top_products, profit_report, filters }) {
  const [startDate, setStartDate] = useState(filters.start_date);
  const [endDate, setEndDate] = useState(filters.end_date);
  const handleFilter = () => {
    router.get(route("reports.index"), { start_date: startDate, end_date: endDate }, { preserveState: true });
  };
  const handleExport = (type) => {
    const url = type === "pdf" ? route("reports.export.pdf") : route("reports.export.csv");
    window.location.href = `${url}?start_date=${startDate}&end_date=${endDate}`;
  };
  return /* @__PURE__ */ jsxs(DashboardLayout, { children: [
    /* @__PURE__ */ jsx(Head, { title: "Sales Reports & Analytics" }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row justify-between items-start md:items-center gap-4", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-3xl font-bold tracking-tight", children: "Reports & Analytics" }),
          /* @__PURE__ */ jsx("p", { className: "text-muted-foreground", children: "Comprehensive overview of your business performance." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-end gap-3 bg-card p-4 rounded-lg border shadow-sm", children: [
          /* @__PURE__ */ jsxs("div", { className: "grid gap-1.5", children: [
            /* @__PURE__ */ jsx(Label, { htmlFor: "start_date", children: "Start Date" }),
            /* @__PURE__ */ jsx(
              Input,
              {
                id: "start_date",
                type: "date",
                value: startDate,
                onChange: (e) => setStartDate(e.target.value),
                className: "w-40"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "grid gap-1.5", children: [
            /* @__PURE__ */ jsx(Label, { htmlFor: "end_date", children: "End Date" }),
            /* @__PURE__ */ jsx(
              Input,
              {
                id: "end_date",
                type: "date",
                value: endDate,
                onChange: (e) => setEndDate(e.target.value),
                className: "w-40"
              }
            )
          ] }),
          /* @__PURE__ */ jsx(Button, { onClick: handleFilter, children: "Filter" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "grid gap-4 md:grid-cols-2 lg:grid-cols-4", children: [
        /* @__PURE__ */ jsxs(Card, { children: [
          /* @__PURE__ */ jsxs(CardHeader, { className: "flex flex-row items-center justify-between space-y-0 pb-2", children: [
            /* @__PURE__ */ jsx(CardTitle, { className: "text-sm font-medium", children: "Total Revenue" }),
            /* @__PURE__ */ jsx(DollarSign, { className: "h-4 w-4 text-muted-foreground" })
          ] }),
          /* @__PURE__ */ jsxs(CardContent, { children: [
            /* @__PURE__ */ jsxs("div", { className: "text-2xl font-bold", children: [
              "৳",
              summary.total_revenue.toLocaleString()
            ] }),
            /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground", children: "For selected period" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs(Card, { children: [
          /* @__PURE__ */ jsxs(CardHeader, { className: "flex flex-row items-center justify-between space-y-0 pb-2", children: [
            /* @__PURE__ */ jsx(CardTitle, { className: "text-sm font-medium", children: "Net Profit" }),
            /* @__PURE__ */ jsx(TrendingUp, { className: "h-4 w-4 text-muted-foreground" })
          ] }),
          /* @__PURE__ */ jsxs(CardContent, { children: [
            /* @__PURE__ */ jsxs("div", { className: "text-2xl font-bold", children: [
              "৳",
              profit_report.total_profit.toLocaleString()
            ] }),
            /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground", children: "Estimated margin" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs(Card, { children: [
          /* @__PURE__ */ jsxs(CardHeader, { className: "flex flex-row items-center justify-between space-y-0 pb-2", children: [
            /* @__PURE__ */ jsx(CardTitle, { className: "text-sm font-medium", children: "Total Orders" }),
            /* @__PURE__ */ jsx(ShoppingCart, { className: "h-4 w-4 text-muted-foreground" })
          ] }),
          /* @__PURE__ */ jsxs(CardContent, { children: [
            /* @__PURE__ */ jsx("div", { className: "text-2xl font-bold", children: summary.total_orders }),
            /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground", children: "Orders processed" })
          ] })
        ] }),
        /* @__PURE__ */ jsx(Card, { className: "flex flex-col justify-center", children: /* @__PURE__ */ jsx(CardContent, { className: "pt-6", children: /* @__PURE__ */ jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxs(Button, { variant: "outline", className: "flex-1", onClick: () => handleExport("pdf"), children: [
            /* @__PURE__ */ jsx(FileText, { className: "h-4 w-4 mr-2" }),
            " PDF"
          ] }),
          /* @__PURE__ */ jsxs(Button, { variant: "outline", className: "flex-1", onClick: () => handleExport("csv"), children: [
            /* @__PURE__ */ jsx(Table, { className: "h-4 w-4 mr-2" }),
            " CSV"
          ] })
        ] }) }) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "grid gap-4 md:grid-cols-7", children: [
        /* @__PURE__ */ jsxs(Card, { className: "col-span-4", children: [
          /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, { children: "Sales Trend" }) }),
          /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsx("div", { className: "h-[300px]", children: /* @__PURE__ */ jsx(ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ jsxs(AreaChart, { data: summary.daily_sales, children: [
            /* @__PURE__ */ jsx("defs", { children: /* @__PURE__ */ jsxs("linearGradient", { id: "colorTotal", x1: "0", y1: "0", x2: "0", y2: "1", children: [
              /* @__PURE__ */ jsx("stop", { offset: "5%", stopColor: "hsl(var(--primary))", stopOpacity: 0.8 }),
              /* @__PURE__ */ jsx("stop", { offset: "95%", stopColor: "hsl(var(--primary))", stopOpacity: 0 })
            ] }) }),
            /* @__PURE__ */ jsx(CartesianGrid, { strokeDasharray: "3 3", vertical: false }),
            /* @__PURE__ */ jsx(
              XAxis,
              {
                dataKey: "date",
                tickFormatter: (val) => new Date(val).toLocaleDateString("en-US", { day: "numeric", month: "short" })
              }
            ),
            /* @__PURE__ */ jsx(YAxis, {}),
            /* @__PURE__ */ jsx(
              Tooltip,
              {
                labelFormatter: (label) => new Date(label).toLocaleDateString("en-US", { dateStyle: "long" }),
                formatter: (value) => [`৳${value.toLocaleString()}`, "Revenue"]
              }
            ),
            /* @__PURE__ */ jsx(Area, { type: "monotone", dataKey: "total", stroke: "hsl(var(--primary))", fillOpacity: 1, fill: "url(#colorTotal)" })
          ] }) }) }) })
        ] }),
        /* @__PURE__ */ jsxs(Card, { className: "col-span-3", children: [
          /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, { children: "Sales Source (Online vs Offline)" }) }),
          /* @__PURE__ */ jsxs(CardContent, { className: "flex flex-col justify-center h-[300px]", children: [
            /* @__PURE__ */ jsx("div", { className: "h-[200px]", children: /* @__PURE__ */ jsx(ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ jsxs(PieChart, { children: [
              /* @__PURE__ */ jsx(
                Pie,
                {
                  data: source_report,
                  cx: "50%",
                  cy: "50%",
                  innerRadius: 60,
                  outerRadius: 80,
                  paddingAngle: 5,
                  dataKey: "total",
                  nameKey: "source",
                  children: source_report.map((entry, index) => /* @__PURE__ */ jsx(Cell, { fill: COLORS[index % COLORS.length] }, `cell-${index}`))
                }
              ),
              /* @__PURE__ */ jsx(Tooltip, { formatter: (value) => `৳${value.toLocaleString()}` })
            ] }) }) }),
            /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 gap-4 mt-4", children: source_report.map((item, i) => /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsx("div", { className: "h-3 w-3 rounded-full", style: { backgroundColor: COLORS[i % COLORS.length] } }),
              /* @__PURE__ */ jsx("span", { className: "text-sm font-medium capitalize", children: item.source }),
              /* @__PURE__ */ jsxs("span", { className: "text-xs text-muted-foreground ml-auto", children: [
                "৳",
                item.total.toLocaleString()
              ] })
            ] }, item.source)) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs(Card, { children: [
        /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, { children: "Top Selling Products" }) }),
        /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsxs(Table$1, { children: [
          /* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
            /* @__PURE__ */ jsx(TableHead, { children: "Product Name" }),
            /* @__PURE__ */ jsx(TableHead, { className: "text-right", children: "Quantity Sold" }),
            /* @__PURE__ */ jsx(TableHead, { className: "text-right", children: "Total Revenue" }),
            /* @__PURE__ */ jsx(TableHead, { className: "text-right", children: "Average Price" })
          ] }) }),
          /* @__PURE__ */ jsxs(TableBody, { children: [
            top_products.map((product) => /* @__PURE__ */ jsxs(TableRow, { children: [
              /* @__PURE__ */ jsx(TableCell, { className: "font-medium", children: product.name }),
              /* @__PURE__ */ jsx(TableCell, { className: "text-right", children: product.total_quantity }),
              /* @__PURE__ */ jsxs(TableCell, { className: "text-right", children: [
                "৳",
                parseFloat(product.total_revenue).toLocaleString()
              ] }),
              /* @__PURE__ */ jsxs(TableCell, { className: "text-right", children: [
                "৳",
                (product.total_revenue / product.total_quantity).toFixed(2)
              ] })
            ] }, product.name)),
            top_products.length === 0 && /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(TableCell, { colSpan: 4, className: "text-center py-6 text-muted-foreground", children: "No sales found for the selected period." }) })
          ] })
        ] }) })
      ] })
    ] })
  ] });
}
export {
  ReportsIndex as default
};
