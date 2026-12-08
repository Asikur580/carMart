import { jsx, jsxs } from "react/jsx-runtime";
import { router, Link } from "@inertiajs/react";
import { D as DashboardLayout } from "./DashboardLayout-BIIecIG7.js";
import { C as Card, a as CardContent, b as CardHeader, c as CardTitle } from "./card-Cu2A6tA2.js";
import { B as Button } from "./button-2vTAXPs7.js";
import { DollarSign, ShoppingCart, Users, TrendingUp, ClipboardList, UserPlus, Package, AlertTriangle, Clock, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { ResponsiveContainer, AreaChart, CartesianGrid, XAxis, YAxis, Tooltip, Area, PieChart, Pie, Cell, BarChart, Bar } from "recharts";
import { B as Badge } from "./badge-B8ph6SKh.js";
import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";
import { c as cn } from "../ssr.js";
import "@radix-ui/react-collapsible";
import "./useAuth-BNR2KP9l.js";
import "axios";
import "./FlashHandler-Dr8sWV7A.js";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
import "./use-toast-CULJV9c_.js";
import "@radix-ui/react-scroll-area";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "react-dom/server";
import "@inertiajs/react/server";
import "@tanstack/react-query";
import "@radix-ui/react-tooltip";
import "clsx";
import "tailwind-merge";
function StatCard({ title, value, change, changeType, icon: Icon }) {
  return /* @__PURE__ */ jsx(Card, { children: /* @__PURE__ */ jsx(CardContent, { className: "p-6", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
    /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsx("p", { className: "text-sm font-medium text-muted-foreground", children: title }),
      /* @__PURE__ */ jsx("p", { className: "text-2xl font-bold", children: value }),
      change && /* @__PURE__ */ jsx("p", { className: `text-xs font-medium ${changeType === "positive" ? "text-success" : changeType === "negative" ? "text-destructive" : "text-muted-foreground"}`, children: change })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-full bg-primary/10", children: /* @__PURE__ */ jsx(Icon, { className: "h-6 w-6 text-primary" }) })
  ] }) }) });
}
function TodayOrderCard({
  title,
  value,
  icon: Icon,
  href,
  color = "primary"
}) {
  const colorClasses = {
    primary: "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground",
    success: "bg-green-500/10 text-green-600 group-hover:bg-green-500 group-hover:text-white",
    warning: "bg-amber-500/10 text-amber-600 group-hover:bg-amber-500 group-hover:text-white",
    destructive: "bg-destructive/10 text-destructive group-hover:bg-destructive group-hover:text-destructive-foreground"
  };
  return /* @__PURE__ */ jsx(
    Card,
    {
      className: "group cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-[1.02] hover:border-primary/50",
      onClick: () => router.visit(href),
      children: /* @__PURE__ */ jsx(CardContent, { className: "p-4 md:p-6", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsx("div", { className: `flex h-12 w-12 items-center justify-center rounded-full transition-colors duration-200 ${colorClasses[color]}`, children: /* @__PURE__ */ jsx(Icon, { className: "h-6 w-6" }) }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ jsx("p", { className: "text-sm font-medium text-muted-foreground", children: title }),
          /* @__PURE__ */ jsx("p", { className: "text-2xl font-bold", children: value })
        ] })
      ] }) })
    }
  );
}
const Progress = React.forwardRef(({ className, value, ...props }, ref) => /* @__PURE__ */ jsx(
  ProgressPrimitive.Root,
  {
    ref,
    className: cn("relative h-4 w-full overflow-hidden rounded-full bg-secondary", className),
    ...props,
    children: /* @__PURE__ */ jsx(
      ProgressPrimitive.Indicator,
      {
        className: "h-full w-full flex-1 bg-primary transition-all",
        style: { transform: `translateX(-${100 - (value || 0)}%)` }
      }
    )
  }
));
Progress.displayName = ProgressPrimitive.Root.displayName;
const COLORS = ["hsl(var(--primary))", "hsl(var(--chart-2))", "hsl(var(--chart-3))", "hsl(var(--chart-4))", "hsl(var(--chart-5))"];
const Dashboard = ({
  stats,
  charts,
  top_products,
  recent_orders,
  low_stock_products,
  out_of_stock_products
}) => {
  const pieData = charts.category_distribution.map((item, index) => ({
    name: item.name,
    value: parseFloat(item.value.toString()),
    color: COLORS[index % COLORS.length]
  }));
  return /* @__PURE__ */ jsx(DashboardLayout, { children: /* @__PURE__ */ jsxs("div", { className: "space-y-4 md:space-y-6", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h1", { className: "text-2xl md:text-3xl font-bold", children: "Dashboard" }),
      /* @__PURE__ */ jsx("p", { className: "text-sm md:text-base text-muted-foreground", children: "Welcome back! Here's your business overview." })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid gap-3 md:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4", children: [
      /* @__PURE__ */ jsx(
        StatCard,
        {
          title: "Total Revenue",
          value: `৳${stats.revenue.value.toLocaleString()}`,
          change: `${stats.revenue.change_percentage >= 0 ? "+" : ""}${stats.revenue.change_percentage}% from last month`,
          changeType: stats.revenue.trend === "up" ? "positive" : "negative",
          icon: DollarSign
        }
      ),
      /* @__PURE__ */ jsx(
        StatCard,
        {
          title: "Total Orders",
          value: stats.orders.value.toString(),
          change: `${stats.orders.change_percentage >= 0 ? "+" : ""}${stats.orders.change_percentage}% from last month`,
          changeType: stats.orders.trend === "up" ? "positive" : "negative",
          icon: ShoppingCart
        }
      ),
      /* @__PURE__ */ jsx(
        StatCard,
        {
          title: "Active Customers",
          value: stats.active_customers.value.toString(),
          change: `${stats.active_customers.change_percentage >= 0 ? "+" : ""}${stats.active_customers.change_percentage}% from last month`,
          changeType: stats.active_customers.trend === "up" ? "positive" : "negative",
          icon: Users
        }
      ),
      /* @__PURE__ */ jsx(
        StatCard,
        {
          title: "Monthly Profit",
          value: `৳${stats.profit.value.toLocaleString()}`,
          change: `${stats.profit.change_percentage >= 0 ? "+" : ""}${stats.profit.change_percentage}% from last month`,
          changeType: stats.profit.trend === "up" ? "positive" : "negative",
          icon: TrendingUp
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h2", { className: "text-lg font-semibold mb-3", children: "Today's Overview" }),
      /* @__PURE__ */ jsxs("div", { className: "grid gap-3 md:gap-4 grid-cols-2 lg:grid-cols-3", children: [
        /* @__PURE__ */ jsx(
          TodayOrderCard,
          {
            title: "Today's Orders",
            value: stats.today_stats.orders,
            icon: ClipboardList,
            href: "/orders",
            color: "primary"
          }
        ),
        /* @__PURE__ */ jsx(
          TodayOrderCard,
          {
            title: "Today's Sales",
            value: `৳${parseFloat(stats.today_stats.sales.toString()).toLocaleString()}`,
            icon: DollarSign,
            href: "/orders",
            color: "success"
          }
        ),
        /* @__PURE__ */ jsx(
          TodayOrderCard,
          {
            title: "New Customers",
            value: stats.today_stats.new_customers,
            icon: UserPlus,
            href: "/users",
            color: "primary"
          }
        ),
        /* @__PURE__ */ jsx(
          TodayOrderCard,
          {
            title: "Out of Stock",
            value: stats.today_stats.out_of_stock,
            icon: Package,
            href: "/products",
            color: "destructive"
          }
        ),
        /* @__PURE__ */ jsx(
          TodayOrderCard,
          {
            title: "Low Stock Alerts",
            value: stats.today_stats.low_stock,
            icon: AlertTriangle,
            href: "/products",
            color: "warning"
          }
        ),
        /* @__PURE__ */ jsx(
          TodayOrderCard,
          {
            title: "Pending Orders",
            value: stats.pending_orders_count,
            icon: Clock,
            href: "/orders?status=pending",
            color: "indigo"
          }
        )
      ] })
    ] }),
    (low_stock_products.length > 0 || out_of_stock_products.length > 0) && /* @__PURE__ */ jsxs("div", { className: "grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ jsxs(Card, { className: "border-destructive/20 bg-destructive/5", children: [
        /* @__PURE__ */ jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxs(CardTitle, { className: "text-lg flex items-center gap-2 text-destructive", children: [
          /* @__PURE__ */ jsx(Package, { className: "h-5 w-5" }),
          " Out of Stock Items"
        ] }) }),
        /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsx("div", { className: "space-y-4", children: out_of_stock_products.length === 0 ? /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground italic", children: "No products currently out of stock." }) : out_of_stock_products.map((p) => /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between text-sm bg-background p-2 rounded border border-destructive/10", children: [
          /* @__PURE__ */ jsx("span", { className: "font-medium", children: p.name }),
          /* @__PURE__ */ jsx(Link, { href: `/restock-orders/create?product_id=${p.id}`, children: /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "sm", className: "h-7 text-[10px] text-destructive hover:text-destructive hover:bg-destructive/10 uppercase font-bold", children: "Restock Now" }) })
        ] }, p.id)) }) })
      ] }),
      /* @__PURE__ */ jsxs(Card, { className: "border-warning/20 bg-warning/5", children: [
        /* @__PURE__ */ jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxs(CardTitle, { className: "text-lg flex items-center gap-2 text-orange-600", children: [
          /* @__PURE__ */ jsx(AlertTriangle, { className: "h-5 w-5" }),
          " Low Stock Alerts"
        ] }) }),
        /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsx("div", { className: "space-y-4", children: low_stock_products.length === 0 ? /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground italic", children: "All inventory levels are healthy." }) : low_stock_products.map((p) => /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between text-sm bg-background p-2 rounded border border-orange-200", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("span", { className: "font-medium", children: p.name }),
            /* @__PURE__ */ jsxs("div", { className: "text-[10px] text-muted-foreground", children: [
              "Threshold: ",
              p.low_stock_alert
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxs("span", { className: "font-bold text-orange-600 font-mono", children: [
              p.stock,
              " left"
            ] }),
            /* @__PURE__ */ jsx(Link, { href: `/restock-orders/create?product_id=${p.id}`, children: /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "sm", className: "h-7 text-[10px] uppercase font-bold text-orange-600 hover:bg-orange-100", children: "Restock" }) })
          ] })
        ] }, p.id)) }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxs(Card, { children: [
      /* @__PURE__ */ jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsx(CardTitle, { className: "text-lg", children: "Monthly Targets" }) }),
      /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsxs("div", { className: "grid gap-4 md:grid-cols-3", children: [
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-sm", children: [
            /* @__PURE__ */ jsx("span", { className: "text-muted-foreground", children: "Revenue Target" }),
            /* @__PURE__ */ jsxs("span", { className: "font-medium", children: [
              "৳",
              stats.revenue.value.toLocaleString(),
              " / ৳50,000"
            ] })
          ] }),
          /* @__PURE__ */ jsx(Progress, { value: Math.min(stats.revenue.value / 5e4 * 100, 100), className: "h-2" }),
          /* @__PURE__ */ jsxs("p", { className: "text-xs text-muted-foreground text-right", children: [
            Math.round(stats.revenue.value / 5e4 * 100),
            "% achieved"
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-sm", children: [
            /* @__PURE__ */ jsx("span", { className: "text-muted-foreground", children: "New Customers" }),
            /* @__PURE__ */ jsxs("span", { className: "font-medium", children: [
              stats.today_stats.new_customers,
              " / 100"
            ] })
          ] }),
          /* @__PURE__ */ jsx(Progress, { value: Math.min(stats.today_stats.new_customers / 100 * 100, 100), className: "h-2" }),
          /* @__PURE__ */ jsxs("p", { className: "text-xs text-muted-foreground text-right", children: [
            Math.round(stats.today_stats.new_customers / 100 * 100),
            "% achieved"
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-sm", children: [
            /* @__PURE__ */ jsx("span", { className: "text-muted-foreground", children: "Orders Target" }),
            /* @__PURE__ */ jsxs("span", { className: "font-medium", children: [
              stats.orders.value,
              " / 400"
            ] })
          ] }),
          /* @__PURE__ */ jsx(Progress, { value: Math.min(stats.orders.value / 400 * 100, 100), className: "h-2" }),
          /* @__PURE__ */ jsxs("p", { className: "text-xs text-muted-foreground text-right", children: [
            Math.round(stats.orders.value / 400 * 100),
            "% achieved"
          ] })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid gap-3 md:gap-4 grid-cols-1 lg:grid-cols-2", children: [
      /* @__PURE__ */ jsxs(Card, { children: [
        /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, { className: "text-lg md:text-xl", children: "Revenue & Profit Trend" }) }),
        /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsx(ResponsiveContainer, { width: "100%", height: 250, children: /* @__PURE__ */ jsxs(AreaChart, { data: charts.revenue_trend, children: [
          /* @__PURE__ */ jsxs("defs", { children: [
            /* @__PURE__ */ jsxs("linearGradient", { id: "colorSales", x1: "0", y1: "0", x2: "0", y2: "1", children: [
              /* @__PURE__ */ jsx("stop", { offset: "5%", stopColor: "hsl(var(--primary))", stopOpacity: 0.3 }),
              /* @__PURE__ */ jsx("stop", { offset: "95%", stopColor: "hsl(var(--primary))", stopOpacity: 0 })
            ] }),
            /* @__PURE__ */ jsxs("linearGradient", { id: "colorProfit", x1: "0", y1: "0", x2: "0", y2: "1", children: [
              /* @__PURE__ */ jsx("stop", { offset: "5%", stopColor: "hsl(var(--chart-2))", stopOpacity: 0.3 }),
              /* @__PURE__ */ jsx("stop", { offset: "95%", stopColor: "hsl(var(--chart-2))", stopOpacity: 0 })
            ] })
          ] }),
          /* @__PURE__ */ jsx(CartesianGrid, { strokeDasharray: "3 3", className: "stroke-border" }),
          /* @__PURE__ */ jsx(XAxis, { dataKey: "month", className: "text-xs" }),
          /* @__PURE__ */ jsx(YAxis, { className: "text-xs" }),
          /* @__PURE__ */ jsx(
            Tooltip,
            {
              contentStyle: {
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px"
              }
            }
          ),
          /* @__PURE__ */ jsx(
            Area,
            {
              type: "monotone",
              dataKey: "sales",
              stroke: "hsl(var(--primary))",
              fillOpacity: 1,
              fill: "url(#colorSales)",
              name: "Revenue"
            }
          ),
          /* @__PURE__ */ jsx(
            Area,
            {
              type: "monotone",
              dataKey: "profit",
              stroke: "hsl(var(--chart-2))",
              fillOpacity: 1,
              fill: "url(#colorProfit)",
              name: "Profit"
            }
          )
        ] }) }) })
      ] }),
      /* @__PURE__ */ jsxs(Card, { children: [
        /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, { className: "text-lg md:text-xl", children: "Sales by Category" }) }),
        /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsx(ResponsiveContainer, { width: "50%", height: 200, children: /* @__PURE__ */ jsxs(PieChart, { children: [
            /* @__PURE__ */ jsx(
              Pie,
              {
                data: pieData,
                cx: "50%",
                cy: "50%",
                innerRadius: 50,
                outerRadius: 80,
                paddingAngle: 2,
                dataKey: "value",
                children: pieData.map((item, index) => /* @__PURE__ */ jsx(Cell, { fill: item.color }, `cell-${index}`))
              }
            ),
            /* @__PURE__ */ jsx(Tooltip, {})
          ] }) }),
          /* @__PURE__ */ jsx("div", { className: "flex-1 space-y-2", children: pieData.map((item) => /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between text-sm", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsx(
                "div",
                {
                  className: "w-3 h-3 rounded-full",
                  style: { backgroundColor: item.color }
                }
              ),
              /* @__PURE__ */ jsx("span", { className: "text-muted-foreground", children: item.name })
            ] }),
            /* @__PURE__ */ jsxs("span", { className: "font-medium", children: [
              item.value,
              "%"
            ] })
          ] }, item.name)) })
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid gap-3 md:gap-4 grid-cols-1 lg:grid-cols-2", children: [
      /* @__PURE__ */ jsxs(Card, { children: [
        /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, { className: "text-lg md:text-xl", children: "Orders Overview" }) }),
        /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsx(ResponsiveContainer, { width: "100%", height: 250, children: /* @__PURE__ */ jsxs(BarChart, { data: charts.revenue_trend, children: [
          /* @__PURE__ */ jsx(CartesianGrid, { strokeDasharray: "3 3", className: "stroke-border" }),
          /* @__PURE__ */ jsx(XAxis, { dataKey: "month", className: "text-xs" }),
          /* @__PURE__ */ jsx(YAxis, { className: "text-xs" }),
          /* @__PURE__ */ jsx(
            Tooltip,
            {
              contentStyle: {
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px"
              }
            }
          ),
          /* @__PURE__ */ jsx(Bar, { dataKey: "sales", fill: "hsl(var(--primary))", radius: [4, 4, 0, 0], name: "Sales" })
        ] }) }) })
      ] }),
      /* @__PURE__ */ jsxs(Card, { children: [
        /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, { className: "text-lg md:text-xl", children: "Customer Growth" }) }),
        /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsx(ResponsiveContainer, { width: "100%", height: 250, children: /* @__PURE__ */ jsxs(BarChart, { data: charts.customer_growth, children: [
          /* @__PURE__ */ jsx(CartesianGrid, { strokeDasharray: "3 3", className: "stroke-border" }),
          /* @__PURE__ */ jsx(XAxis, { dataKey: "month", className: "text-xs" }),
          /* @__PURE__ */ jsx(YAxis, { className: "text-xs" }),
          /* @__PURE__ */ jsx(
            Tooltip,
            {
              contentStyle: {
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px"
              }
            }
          ),
          /* @__PURE__ */ jsx(Bar, { dataKey: "new", name: "New Customers", fill: "hsl(var(--chart-3))", stackId: "a", radius: [0, 0, 0, 0] }),
          /* @__PURE__ */ jsx(Bar, { dataKey: "returning", name: "Returning", fill: "hsl(var(--primary))", stackId: "a", radius: [4, 4, 0, 0] })
        ] }) }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid gap-3 md:gap-4 grid-cols-1 lg:grid-cols-2", children: [
      /* @__PURE__ */ jsxs(Card, { children: [
        /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, { className: "text-lg md:text-xl", children: "Top Selling Products" }) }),
        /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsx("div", { className: "space-y-4", children: top_products.map((product, index) => /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsx("span", { className: "flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm font-medium", children: index + 1 }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("p", { className: "font-medium text-sm", children: product.name }),
              /* @__PURE__ */ jsxs("p", { className: "text-xs text-muted-foreground", children: [
                product.sales_count,
                " sold"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "text-right", children: [
            /* @__PURE__ */ jsxs("p", { className: "font-medium text-sm", children: [
              "৳",
              parseFloat(product.revenue.toString()).toLocaleString()
            ] }),
            /* @__PURE__ */ jsxs("div", { className: `flex items-center justify-end text-xs ${product.trend === "up" ? "text-success" : "text-destructive"}`, children: [
              product.trend === "up" ? /* @__PURE__ */ jsx(ArrowUpRight, { className: "h-3 w-3" }) : /* @__PURE__ */ jsx(ArrowDownRight, { className: "h-3 w-3" }),
              product.change
            ] })
          ] })
        ] }, `${product.name}-${index}`)) }) })
      ] }),
      /* @__PURE__ */ jsxs(Card, { children: [
        /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, { className: "text-lg md:text-xl", children: "Recent Orders" }) }),
        /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsx("div", { className: "space-y-3 md:space-y-4", children: recent_orders.map((order) => /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-border pb-3 md:pb-4 last:border-0", children: [
          /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsx("p", { className: "font-medium text-sm md:text-base", children: order.id }),
            /* @__PURE__ */ jsx("p", { className: "text-xs md:text-sm text-muted-foreground", children: order.customer_name })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between sm:text-right sm:flex-col sm:items-end gap-2", children: [
            /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsx("p", { className: "text-xs md:text-sm text-muted-foreground", children: order.officer_name }),
              /* @__PURE__ */ jsxs("p", { className: "font-medium text-sm md:text-base", children: [
                "৳",
                parseFloat(order.amount.toString()).toLocaleString()
              ] })
            ] }),
            /* @__PURE__ */ jsx(
              Badge,
              {
                variant: order.status === "approved" ? "default" : order.status === "delivered" ? "secondary" : "outline",
                className: "text-xs",
                children: order.status
              }
            )
          ] })
        ] }, order.id)) }) })
      ] })
    ] })
  ] }) });
};
export {
  Dashboard as default
};
