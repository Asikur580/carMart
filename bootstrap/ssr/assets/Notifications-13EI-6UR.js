import { jsx, jsxs } from "react/jsx-runtime";
import { u as useNotifications, D as DashboardLayout } from "./DashboardLayout-BIIecIG7.js";
import { B as Button } from "./button-2vTAXPs7.js";
import { C as Card, b as CardHeader, c as CardTitle, d as CardDescription, a as CardContent } from "./card-Cu2A6tA2.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-Dz0iDEW6.js";
import { Check, Trash2, Bell, Clock, UserPlus, AlertTriangle, Package } from "lucide-react";
import { c as cn } from "../ssr.js";
import { router } from "@inertiajs/react";
import "react";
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
import "@radix-ui/react-tabs";
import "react-dom/server";
import "@inertiajs/react/server";
import "@tanstack/react-query";
import "@radix-ui/react-tooltip";
import "clsx";
import "tailwind-merge";
function Notifications({ notifications: initialNotifications }) {
  const { markAsRead, markAllAsRead } = useNotifications();
  const notificationsList = Array.isArray(initialNotifications) ? initialNotifications : initialNotifications.data || [];
  notificationsList.filter((n) => !n.read_at);
  notificationsList.filter((n) => n.read_at);
  const mappedNotifications = notificationsList.map((n) => {
    let type = "info";
    let title = "Notification";
    let link = void 0;
    if (n.type.includes("OrderCreatedNotification")) {
      type = "order";
      title = "New Order";
      if (n.data?.order_number) link = `/orders?view=${n.data.order_number}`;
    } else if (n.type.includes("OrderApprovedNotification")) {
      type = "order";
      title = "Order Approved";
      if (n.data?.order_number) link = `/orders?view=${n.data.order_number}`;
    } else if (n.type.includes("LowStockNotification")) {
      type = "alert";
      title = "Low Stock Alert";
      if (n.data?.product_name) link = `/products?search=${encodeURIComponent(n.data.product_name)}`;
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
  const displayUnread = mappedNotifications.filter((n) => !n.read);
  mappedNotifications.filter((n) => n.read);
  const deleteNotification = (id) => {
    router.delete(`/notifications/${id}`, {
      preserveScroll: true,
      preserveState: true
    });
  };
  const clearAll = () => {
    if (confirm("Are you sure you want to clear all notifications?")) {
      router.delete("/notifications", {
        preserveScroll: true,
        preserveState: true
      });
    }
  };
  const getIcon = (type) => {
    switch (type) {
      case "order":
        return /* @__PURE__ */ jsx(Package, { className: "h-5 w-5 text-primary" });
      case "alert":
        return /* @__PURE__ */ jsx(AlertTriangle, { className: "h-5 w-5 text-destructive" });
      case "user":
        return /* @__PURE__ */ jsx(UserPlus, { className: "h-5 w-5 text-blue-500" });
      case "info":
        return /* @__PURE__ */ jsx(Clock, { className: "h-5 w-5 text-muted-foreground" });
      default:
        return /* @__PURE__ */ jsx(Bell, { className: "h-5 w-5" });
    }
  };
  const NotificationList = ({ items }) => {
    if (items.length === 0) {
      return /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center justify-center py-12 text-center text-muted-foreground", children: [
        /* @__PURE__ */ jsx(Bell, { className: "h-12 w-12 mb-4 opacity-20" }),
        /* @__PURE__ */ jsx("p", { className: "text-lg font-medium", children: "No notifications" }),
        /* @__PURE__ */ jsx("p", { className: "text-sm", children: "You're all caught up!" })
      ] });
    }
    return /* @__PURE__ */ jsx("div", { className: "space-y-4", children: items.map((notification) => /* @__PURE__ */ jsxs(
      "div",
      {
        className: cn(
          "flex items-start gap-4 p-4 rounded-lg border transition-colors cursor-pointer",
          !notification.read ? "bg-muted/40 border-primary/20" : "bg-card hover:bg-muted/20"
        ),
        onClick: () => {
          markAsRead(notification.id);
          if (notification.link) {
            router.visit(notification.link);
          }
        },
        children: [
          /* @__PURE__ */ jsx("div", { className: cn(
            "flex items-center justify-center h-10 w-10 rounded-full border shadow-sm",
            !notification.read ? "bg-background" : "bg-muted"
          ), children: getIcon(notification.type) }),
          /* @__PURE__ */ jsxs("div", { className: "flex-1 space-y-1", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsx("h4", { className: cn(
                "text-sm font-medium leading-none",
                !notification.read && "font-bold"
              ), children: notification.title }),
              /* @__PURE__ */ jsx("span", { className: "text-xs text-muted-foreground tabular-nums", children: notification.time })
            ] }),
            /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: notification.message })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
            !notification.read && /* @__PURE__ */ jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                className: "h-8 w-8 text-primary hover:text-primary hover:bg-primary/10",
                onClick: (e) => {
                  e.stopPropagation();
                  markAsRead(notification.id);
                },
                title: "Mark as read",
                children: /* @__PURE__ */ jsx(Check, { className: "h-4 w-4" })
              }
            ),
            /* @__PURE__ */ jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                className: "h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10",
                onClick: (e) => {
                  e.stopPropagation();
                  deleteNotification(notification.id);
                },
                title: "Delete",
                children: /* @__PURE__ */ jsx(Trash2, { className: "h-4 w-4" })
              }
            )
          ] })
        ]
      },
      notification.id
    )) });
  };
  return /* @__PURE__ */ jsx(DashboardLayout, { children: /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h1", { className: "text-3xl font-bold tracking-tight", children: "Notifications" }),
        /* @__PURE__ */ jsx("p", { className: "text-muted-foreground", children: "View and manage your alerts and messages." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxs(Button, { variant: "outline", onClick: markAllAsRead, disabled: displayUnread.length === 0, children: [
          /* @__PURE__ */ jsx(Check, { className: "mr-2 h-4 w-4" }),
          "Mark all as read"
        ] }),
        /* @__PURE__ */ jsxs(Button, { variant: "outline", onClick: clearAll, disabled: mappedNotifications.length === 0, children: [
          /* @__PURE__ */ jsx(Trash2, { className: "mr-2 h-4 w-4" }),
          "Clear all"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs(Tabs, { defaultValue: "all", className: "space-y-4", children: [
      /* @__PURE__ */ jsxs(TabsList, { children: [
        /* @__PURE__ */ jsxs(TabsTrigger, { value: "all", className: "relative", children: [
          "All",
          /* @__PURE__ */ jsx("span", { className: "ml-2 text-xs text-muted-foreground", children: mappedNotifications.length })
        ] }),
        /* @__PURE__ */ jsxs(TabsTrigger, { value: "unread", className: "relative", children: [
          "Unread",
          displayUnread.length > 0 && /* @__PURE__ */ jsx("span", { className: "absolute -top-1 -right-1 flex h-3 w-3 items-center justify-center rounded-full bg-destructive", children: /* @__PURE__ */ jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-destructive-foreground animate-pulse" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsx(TabsContent, { value: "all", children: /* @__PURE__ */ jsxs(Card, { children: [
        /* @__PURE__ */ jsxs(CardHeader, { children: [
          /* @__PURE__ */ jsx(CardTitle, { children: "All Notifications" }),
          /* @__PURE__ */ jsx(CardDescription, { children: "A complete history of your system alerts." })
        ] }),
        /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsx(NotificationList, { items: mappedNotifications }) })
      ] }) }),
      /* @__PURE__ */ jsx(TabsContent, { value: "unread", children: /* @__PURE__ */ jsxs(Card, { children: [
        /* @__PURE__ */ jsxs(CardHeader, { children: [
          /* @__PURE__ */ jsx(CardTitle, { children: "Unread Notifications" }),
          /* @__PURE__ */ jsx(CardDescription, { children: "Messages required your attention." })
        ] }),
        /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsx(NotificationList, { items: displayUnread }) })
      ] }) })
    ] })
  ] }) });
}
export {
  Notifications as default
};
