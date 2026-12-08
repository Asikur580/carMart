import { jsxs, Fragment, jsx } from "react/jsx-runtime";
import * as React from "react";
import { useState, useMemo, useEffect } from "react";
import { usePage, Link, router } from "@inertiajs/react";
import { X, TrendingUp, LayoutDashboard, ClipboardList, ShoppingCart, Briefcase, Tag, FolderTree, Package, Layers, BookOpen, ArrowRightLeft, History, ChevronDown, ChevronRight, DollarSign, Users, BarChart3, Shield, LogOut, Bell, Clock, UserPlus, AlertTriangle, Menu, Search } from "lucide-react";
import { c as cn } from "../ssr.js";
import * as CollapsiblePrimitive from "@radix-ui/react-collapsible";
import { u as useAuth } from "./useAuth-BNR2KP9l.js";
import { B as Button, I as Input } from "./button-2vTAXPs7.js";
import { D as DropdownMenu, c as DropdownMenuTrigger, d as DropdownMenuContent, f as DropdownMenuSeparator, g as DropdownMenuItem, A as Avatar, a as AvatarFallback, e as DropdownMenuLabel, F as FlashHandler } from "./FlashHandler-BtZAzn05.js";
import { S as ScrollArea } from "./use-toast-CULJV9c_.js";
const Collapsible = CollapsiblePrimitive.Root;
const CollapsibleTrigger = CollapsiblePrimitive.CollapsibleTrigger;
const CollapsibleContent = CollapsiblePrimitive.CollapsibleContent;
const MOBILE_BREAKPOINT = 768;
function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState(void 0);
  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };
    mql.addEventListener("change", onChange);
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    return () => mql.removeEventListener("change", onChange);
  }, []);
  return !!isMobile;
}
const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Orders", href: "/orders", icon: ClipboardList },
  { name: "POS", href: "/pos", icon: ShoppingCart },
  { name: "Service Invoices", href: "/services", icon: Briefcase },
  { name: "Brands", href: "/brands", icon: Tag },
  { name: "Categories", href: "/categories", icon: FolderTree },
  { name: "Products", href: "/products", icon: Package },
  { name: "Attributes", href: "/attributes", icon: Layers },
  { name: "Units", href: "/units", icon: Layers },
  { name: "Blog & Guides", href: "/admin/blogs", icon: BookOpen },
  { name: "SEO Redirects", href: "/admin/redirects", icon: ArrowRightLeft }
];
const rolePermissionItems = [
  { name: "Users", href: "/users" },
  { name: "Manage Roles", href: "/roles" },
  { name: "Manage Permissions", href: "/permissions" }
];
function Sidebar({ isOpen, onClose }) {
  const isMobile = useIsMobile();
  const { url: pathname } = usePage();
  const [inventoryOpen, setInventoryOpen] = useState(
    pathname.startsWith("/inventory") || pathname.startsWith("/suppliers")
  );
  const [hrmOpen, setHrmOpen] = useState(
    pathname.startsWith("/hrm")
  );
  const [rolesOpen, setRolesOpen] = useState(
    pathname.startsWith("/users") || pathname.startsWith("/roles") || pathname.startsWith("/permissions")
  );
  const [reportsOpen, setReportsOpen] = useState(
    pathname.startsWith("/reports")
  );
  const [accountingOpen, setAccountingOpen] = useState(
    pathname.startsWith("/accounting")
  );
  const { user, logout } = useAuth();
  const hasPermission = (permission) => {
    const result = user?.permissions?.includes(permission) || false;
    return result;
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    isOpen && isMobile && /* @__PURE__ */ jsx(
      "div",
      {
        className: "fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden",
        onClick: onClose,
        "aria-hidden": "true"
      }
    ),
    /* @__PURE__ */ jsx(
      "aside",
      {
        className: cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transition-transform duration-300 lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        ),
        children: /* @__PURE__ */ jsxs("div", { className: "flex h-full flex-col", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: onClose,
              className: "absolute right-4 top-4 lg:hidden",
              children: /* @__PURE__ */ jsx(X, { className: "h-5 w-5" })
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "flex h-16 items-center gap-2 border-b border-border px-6", children: [
            /* @__PURE__ */ jsx("div", { className: "flex h-8 w-8 items-center justify-center rounded-lg bg-primary", children: /* @__PURE__ */ jsx(TrendingUp, { className: "h-5 w-5 text-primary-foreground" }) }),
            /* @__PURE__ */ jsx("span", { className: "text-lg font-semibold", children: "SalesHub" })
          ] }),
          /* @__PURE__ */ jsxs("nav", { className: "flex-1 space-y-1 px-3 py-4 overflow-y-auto", children: [
            navigation.filter((item) => {
              if (item.name === "Orders")
                return hasPermission("order.view");
              if (item.name === "POS")
                return hasPermission("order.view");
              if (item.name === "Brands")
                return hasPermission("brand.view");
              if (item.name === "Categories")
                return hasPermission("category.view");
              if (item.name === "Products")
                return hasPermission("product.view");
              if (item.name === "Blog & Guides")
                return hasPermission("product.view");
              if (item.name === "SEO Redirects")
                return hasPermission("product.view");
              if (item.name === "Attributes")
                return hasPermission("product.view");
              if (item.name === "Units")
                return hasPermission("unit.view");
              return true;
            }).map((item) => /* @__PURE__ */ jsxs(
              Link,
              {
                href: item.href,
                onClick: onClose,
                className: cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  pathname === item.href ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                ),
                children: [
                  /* @__PURE__ */ jsx(item.icon, { className: "h-5 w-5" }),
                  item.name
                ]
              },
              item.name
            )),
            (hasPermission("inventory.view_history") || hasPermission("inventory.adjust") || hasPermission("restock.view") || hasPermission("supplier.view")) && /* @__PURE__ */ jsxs(
              Collapsible,
              {
                open: inventoryOpen,
                onOpenChange: setInventoryOpen,
                children: [
                  /* @__PURE__ */ jsxs(CollapsibleTrigger, { className: "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground", children: [
                    /* @__PURE__ */ jsx(History, { className: "h-5 w-5" }),
                    /* @__PURE__ */ jsx("span", { className: "flex-1 text-left", children: "Inventory" }),
                    inventoryOpen ? /* @__PURE__ */ jsx(ChevronDown, { className: "h-4 w-4" }) : /* @__PURE__ */ jsx(ChevronRight, { className: "h-4 w-4" })
                  ] }),
                  /* @__PURE__ */ jsxs(CollapsibleContent, { className: "space-y-1 pl-8 pt-1", children: [
                    hasPermission("inventory.view_history") && /* @__PURE__ */ jsx(
                      Link,
                      {
                        href: "/inventory/history",
                        onClick: onClose,
                        className: cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                          pathname === "/inventory/history" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        ),
                        children: "Stock History"
                      }
                    ),
                    hasPermission("inventory.adjust") && /* @__PURE__ */ jsx(
                      Link,
                      {
                        href: "/inventory/adjust",
                        onClick: onClose,
                        className: cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                          pathname === "/inventory/adjust" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        ),
                        children: "Manual Adjustment"
                      }
                    ),
                    hasPermission("restock.view") && /* @__PURE__ */ jsx(
                      Link,
                      {
                        href: "/restock-orders",
                        onClick: onClose,
                        className: cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                          pathname === "/restock-orders" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        ),
                        children: "Restock Orders"
                      }
                    ),
                    hasPermission("supplier.view") && /* @__PURE__ */ jsx(
                      Link,
                      {
                        href: "/suppliers",
                        onClick: onClose,
                        className: cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                          pathname === "/suppliers" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        ),
                        children: "Suppliers"
                      }
                    )
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsxs(
              Collapsible,
              {
                open: accountingOpen,
                onOpenChange: setAccountingOpen,
                children: [
                  /* @__PURE__ */ jsxs(CollapsibleTrigger, { className: "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground", children: [
                    /* @__PURE__ */ jsx(DollarSign, { className: "h-5 w-5" }),
                    /* @__PURE__ */ jsx("span", { className: "flex-1 text-left", children: "Accounting" }),
                    accountingOpen ? /* @__PURE__ */ jsx(ChevronDown, { className: "h-4 w-4" }) : /* @__PURE__ */ jsx(ChevronRight, { className: "h-4 w-4" })
                  ] }),
                  /* @__PURE__ */ jsxs(CollapsibleContent, { className: "space-y-1 pl-8 pt-1", children: [
                    /* @__PURE__ */ jsx(
                      Link,
                      {
                        href: "/accounting/expenses",
                        onClick: onClose,
                        className: cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                          pathname === "/accounting/expenses" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        ),
                        children: "Expenses"
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      Link,
                      {
                        href: "/accounting/expense-categories",
                        onClick: onClose,
                        className: cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                          pathname === "/accounting/expense-categories" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        ),
                        children: "Expense Categories"
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      Link,
                      {
                        href: "/accounting/payments/customer-dues",
                        onClick: onClose,
                        className: cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                          pathname === "/accounting/payments/customer-dues" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        ),
                        children: "Customer Dues"
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      Link,
                      {
                        href: "/accounting/payments/supplier-dues",
                        onClick: onClose,
                        className: cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                          pathname === "/accounting/payments/supplier-dues" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        ),
                        children: "Supplier Dues"
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      Link,
                      {
                        href: "/accounting/payments",
                        onClick: onClose,
                        className: cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                          pathname === "/accounting/payments" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        ),
                        children: "Payment Ledger"
                      }
                    ),
                    /* @__PURE__ */ jsx("div", { className: "my-2 border-t border-border/50 mx-2" }),
                    /* @__PURE__ */ jsx(
                      Link,
                      {
                        href: "/accounting/reports/cashbook",
                        onClick: onClose,
                        className: cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                          pathname === "/accounting/reports/cashbook" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        ),
                        children: "Cashbook"
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      Link,
                      {
                        href: "/accounting/reports/profit-loss",
                        onClick: onClose,
                        className: cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                          pathname === "/accounting/reports/profit-loss" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        ),
                        children: "Profit & Loss"
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      Link,
                      {
                        href: "/accounting/reports/daily-sales",
                        onClick: onClose,
                        className: cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                          pathname === "/accounting/reports/daily-sales" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        ),
                        children: "Daily Sales"
                      }
                    )
                  ] })
                ]
              }
            ),
            (hasPermission("hrm.employee.view") || hasPermission("hrm.attendance.view") || hasPermission("hrm.payroll.view") || hasPermission("hrm.leave.view")) && /* @__PURE__ */ jsxs(
              Collapsible,
              {
                open: hrmOpen,
                onOpenChange: setHrmOpen,
                children: [
                  /* @__PURE__ */ jsxs(CollapsibleTrigger, { className: "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground", children: [
                    /* @__PURE__ */ jsx(Users, { className: "h-5 w-5" }),
                    /* @__PURE__ */ jsx("span", { className: "flex-1 text-left", children: "HRM" }),
                    hrmOpen ? /* @__PURE__ */ jsx(ChevronDown, { className: "h-4 w-4" }) : /* @__PURE__ */ jsx(ChevronRight, { className: "h-4 w-4" })
                  ] }),
                  /* @__PURE__ */ jsxs(CollapsibleContent, { className: "space-y-1 pl-8 pt-1", children: [
                    hasPermission("hrm.employee.view") && /* @__PURE__ */ jsx(
                      Link,
                      {
                        href: "/hrm/employees",
                        onClick: onClose,
                        className: cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                          pathname === "/hrm/employees" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        ),
                        children: "Employees"
                      }
                    ),
                    hasPermission("hrm.attendance.view") && /* @__PURE__ */ jsx(
                      Link,
                      {
                        href: "/hrm/attendance",
                        onClick: onClose,
                        className: cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                          pathname === "/hrm/attendance" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        ),
                        children: "Attendance"
                      }
                    ),
                    hasPermission("hrm.leave.view") && /* @__PURE__ */ jsx(
                      Link,
                      {
                        href: "/hrm/leaves",
                        onClick: onClose,
                        className: cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                          pathname === "/hrm/leaves" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        ),
                        children: "Leave Requests"
                      }
                    ),
                    hasPermission("hrm.payroll.view") && /* @__PURE__ */ jsx(
                      Link,
                      {
                        href: "/hrm/payroll",
                        onClick: onClose,
                        className: cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                          pathname === "/hrm/payroll" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        ),
                        children: "Payroll & Salaries"
                      }
                    )
                  ] })
                ]
              }
            ),
            hasPermission("report.view") && /* @__PURE__ */ jsxs(
              Collapsible,
              {
                open: reportsOpen,
                onOpenChange: setReportsOpen,
                children: [
                  /* @__PURE__ */ jsxs(CollapsibleTrigger, { className: "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground", children: [
                    /* @__PURE__ */ jsx(BarChart3, { className: "h-5 w-5" }),
                    /* @__PURE__ */ jsx("span", { className: "flex-1 text-left", children: "Reports" }),
                    reportsOpen ? /* @__PURE__ */ jsx(ChevronDown, { className: "h-4 w-4" }) : /* @__PURE__ */ jsx(ChevronRight, { className: "h-4 w-4" })
                  ] }),
                  /* @__PURE__ */ jsx(CollapsibleContent, { className: "space-y-1 pl-8 pt-1", children: /* @__PURE__ */ jsx(
                    Link,
                    {
                      href: "/reports",
                      onClick: onClose,
                      className: cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                        pathname === "/reports" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      ),
                      children: "Sales Reports"
                    }
                  ) })
                ]
              }
            ),
            (hasPermission("user.view") || hasPermission("role.view") || hasPermission("permission.view")) && /* @__PURE__ */ jsxs(
              Collapsible,
              {
                open: rolesOpen,
                onOpenChange: setRolesOpen,
                children: [
                  /* @__PURE__ */ jsxs(CollapsibleTrigger, { className: "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground", children: [
                    /* @__PURE__ */ jsx(Shield, { className: "h-5 w-5" }),
                    /* @__PURE__ */ jsx("span", { className: "flex-1 text-left", children: "Roles & Permissions" }),
                    rolesOpen ? /* @__PURE__ */ jsx(ChevronDown, { className: "h-4 w-4" }) : /* @__PURE__ */ jsx(ChevronRight, { className: "h-4 w-4" })
                  ] }),
                  /* @__PURE__ */ jsx(CollapsibleContent, { className: "space-y-1 pl-8 pt-1", children: rolePermissionItems.filter((item) => {
                    if (item.href === "/users")
                      return hasPermission(
                        "user.view"
                      );
                    if (item.href === "/roles")
                      return hasPermission(
                        "role.view"
                      );
                    if (item.href === "/permissions")
                      return hasPermission(
                        "permission.view"
                      );
                    return true;
                  }).map((item) => /* @__PURE__ */ jsx(
                    Link,
                    {
                      href: item.href,
                      onClick: onClose,
                      className: cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                        pathname === item.href ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      ),
                      children: item.name
                    },
                    item.name
                  )) })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsx("div", { className: "border-t border-border p-4", children: /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: () => logout(),
              className: "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
              children: [
                /* @__PURE__ */ jsx(LogOut, { className: "h-5 w-5" }),
                "Logout"
              ]
            }
          ) })
        ] })
      }
    )
  ] });
}
function useNotifications() {
  const { auth } = usePage().props;
  const user = auth?.user;
  const unreadCount = user?.unread_count || 0;
  const rawNotifications = user?.notifications || [];
  const notifications = useMemo(() => {
    return rawNotifications.map((n) => {
      let type = "info";
      let title = "Notification";
      let link = void 0;
      const nType = n.type || "";
      if (nType.includes("OrderCreatedNotification")) {
        type = "order";
        title = "New Order";
        if (n.data?.order_number) {
          link = `/orders?view=${n.data.order_number}`;
        }
      } else if (nType.includes("OrderApprovedNotification")) {
        type = "order";
        title = "Order Approved";
        if (n.data?.order_number) {
          link = `/orders?view=${n.data.order_number}`;
        }
      } else if (nType.includes("LowStockNotification")) {
        type = "alert";
        title = "Low Stock Alert";
        if (n.data?.product_name) {
          link = `/products?search=${encodeURIComponent(n.data.product_name)}`;
        }
      }
      return {
        id: n.id,
        title,
        message: n.data?.message || "",
        time: new Date(n.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        read: !!n.read_at,
        type,
        link,
        created_at: n.created_at
      };
    });
  }, [rawNotifications]);
  const markAsRead = (id) => {
    if (!user) return;
    router.post(`/notifications/${id}/read`, {}, {
      preserveScroll: true,
      preserveState: true
    });
  };
  const markAllAsRead = () => {
    if (!user) return;
    router.post("/notifications/read-all", {}, {
      preserveScroll: true,
      preserveState: true
    });
  };
  const fetchNotifications = () => {
    router.reload({ only: ["auth"] });
  };
  useEffect(() => {
    if (user) {
      const interval = setInterval(() => {
        fetchNotifications();
      }, 6e4);
      return () => clearInterval(interval);
    }
  }, [user]);
  return {
    notifications,
    unreadCount,
    isLoading: false,
    // Inertia handles its own loading states
    fetchNotifications,
    markAsRead,
    markAllAsRead
  };
}
function NotificationsMenu() {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const getIcon = (type) => {
    switch (type) {
      case "order":
        return /* @__PURE__ */ jsx(Package, { className: "h-4 w-4 text-primary" });
      case "alert":
        return /* @__PURE__ */ jsx(AlertTriangle, { className: "h-4 w-4 text-destructive" });
      case "user":
        return /* @__PURE__ */ jsx(UserPlus, { className: "h-4 w-4 text-blue-500" });
      case "info":
        return /* @__PURE__ */ jsx(Clock, { className: "h-4 w-4 text-muted-foreground" });
      default:
        return /* @__PURE__ */ jsx(Bell, { className: "h-4 w-4" });
    }
  };
  return /* @__PURE__ */ jsxs(DropdownMenu, { children: [
    /* @__PURE__ */ jsx(DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ jsxs(Button, { variant: "ghost", size: "icon", className: "relative", children: [
      /* @__PURE__ */ jsx(Bell, { className: "h-5 w-5" }),
      unreadCount > 0 && /* @__PURE__ */ jsx("span", { className: "absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-medium text-destructive-foreground", children: unreadCount })
    ] }) }),
    /* @__PURE__ */ jsxs(DropdownMenuContent, { align: "end", className: "w-80", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between px-4 py-2", children: [
        /* @__PURE__ */ jsx("span", { className: "font-semibold", children: "Notifications" }),
        unreadCount > 0 && /* @__PURE__ */ jsx(
          Button,
          {
            variant: "ghost",
            size: "sm",
            className: "text-xs h-auto px-2 py-1 text-primary",
            onClick: markAllAsRead,
            children: "Mark all as read"
          }
        )
      ] }),
      /* @__PURE__ */ jsx(DropdownMenuSeparator, {}),
      /* @__PURE__ */ jsx(ScrollArea, { className: "h-[300px]", children: notifications.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center justify-center h-full p-4 text-center text-muted-foreground", children: [
        /* @__PURE__ */ jsx(Bell, { className: "h-8 w-8 mb-2 opacity-20" }),
        /* @__PURE__ */ jsx("p", { children: "No notifications" })
      ] }) : /* @__PURE__ */ jsx("div", { className: "flex flex-col p-1", children: notifications.map((notification) => /* @__PURE__ */ jsx(
        DropdownMenuItem,
        {
          className: cn(
            "flex flex-col items-start gap-1 p-3 cursor-pointer",
            !notification.read && "bg-muted/50"
          ),
          onClick: () => {
            markAsRead(notification.id);
            if (notification.link) {
              router.visit(notification.link);
            }
          },
          children: /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3 w-full", children: [
            /* @__PURE__ */ jsx("div", { className: cn(
              "flex items-center justify-center h-8 w-8 rounded-full border",
              !notification.read ? "bg-background" : "bg-muted"
            ), children: getIcon(notification.type) }),
            /* @__PURE__ */ jsxs("div", { className: "flex-1 space-y-1", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsx("p", { className: cn(
                  "text-sm font-medium leading-none",
                  !notification.read && "font-semibold"
                ), children: notification.title }),
                /* @__PURE__ */ jsx("span", { className: "text-xs text-muted-foreground tabular-nums", children: notification.time })
              ] }),
              /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground line-clamp-2", children: notification.message })
            ] }),
            !notification.read && /* @__PURE__ */ jsx("span", { className: "h-2 w-2 rounded-full bg-primary flex-shrink-0 mt-2" })
          ] })
        },
        notification.id
      )) }) }),
      /* @__PURE__ */ jsx(DropdownMenuSeparator, {}),
      /* @__PURE__ */ jsx("div", { className: "p-2", children: /* @__PURE__ */ jsx(
        Button,
        {
          variant: "outline",
          className: "w-full text-xs h-8",
          onClick: () => router.visit("/notifications"),
          children: "View All Notifications"
        }
      ) })
    ] })
  ] });
}
function Topbar({ onMenuClick }) {
  const { user, logout } = useAuth();
  const handleLogout = async () => {
    await logout();
    router.visit("/login");
  };
  const getInitials = (name) => {
    return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
  };
  return /* @__PURE__ */ jsxs("header", { className: "sticky top-0 z-40 flex h-16 items-center gap-4 border-b border-border bg-background px-4 lg:px-6", children: [
    /* @__PURE__ */ jsx(
      Button,
      {
        variant: "ghost",
        size: "icon",
        className: "lg:hidden",
        onClick: onMenuClick,
        children: /* @__PURE__ */ jsx(Menu, { className: "h-5 w-5" })
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "flex flex-1 items-center gap-4", children: /* @__PURE__ */ jsxs("div", { className: "relative w-full max-w-md hidden sm:block", children: [
      /* @__PURE__ */ jsx(Search, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }),
      /* @__PURE__ */ jsx(
        Input,
        {
          type: "search",
          placeholder: "Search...",
          className: "pl-10"
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
      /* @__PURE__ */ jsx(NotificationsMenu, {}),
      /* @__PURE__ */ jsxs(DropdownMenu, { children: [
        /* @__PURE__ */ jsx(DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ jsxs("button", { className: "flex items-center gap-3 rounded-lg transition-colors hover:bg-muted px-2 py-1", children: [
          /* @__PURE__ */ jsxs("div", { className: "text-right hidden md:block", children: [
            /* @__PURE__ */ jsx("p", { className: "text-sm font-medium", children: user?.name || "User" }),
            /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground", children: user?.roles?.map((r) => r.name).join(", ") || user?.role || "N/A" })
          ] }),
          /* @__PURE__ */ jsx(Avatar, { children: /* @__PURE__ */ jsx(AvatarFallback, { className: "bg-primary text-primary-foreground", children: user ? getInitials(user.name) : "U" }) })
        ] }) }),
        /* @__PURE__ */ jsxs(DropdownMenuContent, { align: "end", className: "w-56", children: [
          /* @__PURE__ */ jsx(DropdownMenuLabel, { children: "My Account" }),
          /* @__PURE__ */ jsx(DropdownMenuSeparator, {}),
          /* @__PURE__ */ jsx(DropdownMenuItem, { onClick: () => router.visit("/profile"), children: "Profile" }),
          /* @__PURE__ */ jsx(DropdownMenuItem, { onClick: () => router.visit("/settings"), children: "Settings" }),
          /* @__PURE__ */ jsx(DropdownMenuSeparator, {}),
          /* @__PURE__ */ jsx(DropdownMenuItem, { className: "text-destructive", onClick: handleLogout, children: "Logout" })
        ] })
      ] })
    ] })
  ] });
}
function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return /* @__PURE__ */ jsxs("div", { className: "flex min-h-screen w-full", children: [
    /* @__PURE__ */ jsx(FlashHandler, {}),
    /* @__PURE__ */ jsx(
      Sidebar,
      {
        isOpen: sidebarOpen,
        onClose: () => setSidebarOpen(false)
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "flex flex-1 flex-col lg:pl-64", children: [
      /* @__PURE__ */ jsx(Topbar, { onMenuClick: () => setSidebarOpen(true) }),
      /* @__PURE__ */ jsx("main", { className: "flex-1 p-4 md:p-6 bg-muted/30", children })
    ] })
  ] });
}
export {
  DashboardLayout as D,
  useNotifications as u
};
