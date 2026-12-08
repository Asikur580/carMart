import { jsxs, jsx } from "react/jsx-runtime";
import { useState } from "react";
import { I as Input, B as Button } from "./button-2vTAXPs7.js";
import { L as Label } from "./label-CNvk9rvV.js";
import { C as Card, a as CardContent } from "./card-Cu2A6tA2.js";
import { useForm, Head } from "@inertiajs/react";
import { ShieldAlert, Activity, Phone, Lock, EyeOff, Eye, ArrowRight } from "lucide-react";
import "../ssr.js";
import "react-dom/server";
import "@inertiajs/react/server";
import "@tanstack/react-query";
import "@radix-ui/react-tooltip";
import "clsx";
import "tailwind-merge";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "@radix-ui/react-label";
const AdminLogin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { data, setData, post, processing, errors } = useForm({
    login: "",
    password: "",
    remember: false
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    post("/admin/login");
  };
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen items-center justify-center bg-muted/50 flex flex-col font-sans", children: [
    /* @__PURE__ */ jsx(Head, { title: "Admin Login - CarMart" }),
    /* @__PURE__ */ jsx("main", { className: "flex w-full items-center justify-center p-4 py-16", children: /* @__PURE__ */ jsx(Card, { className: "w-full max-w-[440px] border-none shadow-[0_20px_50px_rgba(0,0,0,0.05)] rounded-[2.5rem] overflow-hidden bg-card", children: /* @__PURE__ */ jsxs(CardContent, { className: "p-8 md:p-12", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center mb-10 text-center", children: [
        /* @__PURE__ */ jsx("div", { className: "w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mb-6 shadow-inner relative group", children: /* @__PURE__ */ jsx(ShieldAlert, { className: "w-10 h-10 text-primary relative z-10" }) }),
        /* @__PURE__ */ jsxs("h1", { className: "text-3xl font-black italic tracking-tighter text-foreground uppercase", children: [
          "System",
          " ",
          /* @__PURE__ */ jsx("span", { className: "text-primary", children: "Access" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-center gap-2 mt-2", children: [
          /* @__PURE__ */ jsx(Activity, { className: "w-3 h-3 text-primary animate-pulse" }),
          /* @__PURE__ */ jsx("p", { className: "text-muted-foreground text-xs font-bold uppercase tracking-widest px-2", children: "Authorized Personnel Only" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsx(Label, { className: "text-[10px] font-black uppercase tracking-widest text-primary ml-1", children: "Phone or Email" }),
            /* @__PURE__ */ jsxs("div", { className: "relative group", children: [
              /* @__PURE__ */ jsx(Phone, { className: "absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" }),
              /* @__PURE__ */ jsx(
                Input,
                {
                  type: "text",
                  placeholder: "Enter Phone or Email",
                  value: data.login,
                  onChange: (e) => setData("login", e.target.value),
                  className: "pl-12 h-14 bg-muted/50 border-border focus:border-primary focus:ring-primary/10 rounded-2xl text-sm font-black",
                  required: true
                }
              )
            ] }),
            errors.login && /* @__PURE__ */ jsxs("p", { className: "text-primary text-[10px] font-black uppercase tracking-widest mt-2 ml-2 flex items-center gap-2", children: [
              /* @__PURE__ */ jsx("span", { className: "w-1 h-1 bg-current rounded-full" }),
              " ",
              errors.login
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsx("div", { className: "flex justify-between", children: /* @__PURE__ */ jsx(Label, { className: "text-[10px] font-black uppercase tracking-widest text-primary ml-1", children: "Security Key" }) }),
            /* @__PURE__ */ jsxs("div", { className: "relative group", children: [
              /* @__PURE__ */ jsx(Lock, { className: "absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" }),
              /* @__PURE__ */ jsx(
                Input,
                {
                  type: showPassword ? "text" : "password",
                  placeholder: "••••••••",
                  value: data.password,
                  onChange: (e) => setData(
                    "password",
                    e.target.value
                  ),
                  className: "pl-12 pr-12 h-14 bg-muted/50 border-border focus:border-primary focus:ring-primary/10 rounded-2xl text-sm font-black",
                  required: true
                }
              ),
              /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setShowPassword(!showPassword),
                  className: "absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-muted-foreground",
                  children: showPassword ? /* @__PURE__ */ jsx(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ jsx(Eye, { className: "w-4 h-4" })
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "flex items-center px-1 pt-1 justify-between", children: /* @__PURE__ */ jsxs("label", { className: "flex items-center space-x-2 cursor-pointer group", children: [
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "checkbox",
              checked: data.remember,
              onChange: (e) => setData(
                "remember",
                e.target.checked
              ),
              className: "w-4 h-4 rounded-md border-border text-primary focus:ring-primary/20"
            }
          ),
          /* @__PURE__ */ jsx("span", { className: "text-[10px] font-black text-muted-foreground uppercase tracking-widest group-hover:text-muted-foreground transition-colors", children: "Trust Terminal" })
        ] }) }),
        /* @__PURE__ */ jsx(
          Button,
          {
            type: "submit",
            disabled: processing,
            className: "w-full h-14 bg-primary hover:bg-black text-white text-sm font-black uppercase tracking-widest rounded-2xl transition-all duration-300 shadow-xl shadow-primary/20 group mt-4 overflow-hidden",
            children: /* @__PURE__ */ jsxs("span", { className: "relative z-10 flex items-center justify-center gap-2", children: [
              processing ? "Authorizing..." : "Initialize Session",
              !processing && /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4 group-hover:translate-x-1 transition-transform" })
            ] })
          }
        )
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-10 pt-8 border-t border-gray-50 text-center", children: /* @__PURE__ */ jsxs("p", { className: "text-[10px] font-black text-muted-foreground uppercase tracking-widest", children: [
        "Core Management by",
        " ",
        /* @__PURE__ */ jsx("span", { className: "text-primary", children: "CarMart Systems" })
      ] }) })
    ] }) }) })
  ] });
};
export {
  AdminLogin as default
};
