import { jsx, jsxs } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { I as Input, B as Button } from "./button-2vTAXPs7.js";
import { L as Label } from "./label-CNvk9rvV.js";
import { C as Card, b as CardHeader, c as CardTitle, d as CardDescription, a as CardContent } from "./card-Cu2A6tA2.js";
import { A as Alert, b as AlertDescription } from "./alert-CaX0lNa4.js";
import { TrendingUp, AlertCircle } from "lucide-react";
import { router, Link } from "@inertiajs/react";
import { u as useAuth } from "./useAuth-BNR2KP9l.js";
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
import "axios";
const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { register, user } = useAuth();
  useEffect(() => {
    if (user) {
      router.visit("/");
    }
  }, [user]);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    setIsLoading(true);
    const result = await register(formData.name, formData.email, formData.password);
    if (result.success) {
      router.visit("/");
    } else {
      setError(result.error || "Registration failed");
    }
    setIsLoading(false);
  };
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-muted/30", children: /* @__PURE__ */ jsxs(Card, { className: "w-full max-w-md", children: [
    /* @__PURE__ */ jsxs(CardHeader, { className: "space-y-1 text-center", children: [
      /* @__PURE__ */ jsx("div", { className: "mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-primary mb-4", children: /* @__PURE__ */ jsx(TrendingUp, { className: "h-6 w-6 text-primary-foreground" }) }),
      /* @__PURE__ */ jsx(CardTitle, { className: "text-2xl font-bold", children: "Create Account" }),
      /* @__PURE__ */ jsx(CardDescription, { children: "Enter your details to create a new account" })
    ] }),
    /* @__PURE__ */ jsxs(CardContent, { children: [
      error && /* @__PURE__ */ jsxs(Alert, { variant: "destructive", className: "mb-4", children: [
        /* @__PURE__ */ jsx(AlertCircle, { className: "h-4 w-4" }),
        /* @__PURE__ */ jsx(AlertDescription, { children: error })
      ] }),
      /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsx(Label, { htmlFor: "name", children: "Full Name" }),
          /* @__PURE__ */ jsx(
            Input,
            {
              id: "name",
              type: "text",
              placeholder: "John Doe",
              value: formData.name,
              onChange: handleChange,
              required: true
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsx(Label, { htmlFor: "email", children: "Email" }),
          /* @__PURE__ */ jsx(
            Input,
            {
              id: "email",
              type: "email",
              placeholder: "john@example.com",
              value: formData.email,
              onChange: handleChange,
              required: true
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsx(Label, { htmlFor: "password", children: "Password" }),
          /* @__PURE__ */ jsx(
            Input,
            {
              id: "password",
              type: "password",
              value: formData.password,
              onChange: handleChange,
              required: true
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsx(Label, { htmlFor: "confirmPassword", children: "Confirm Password" }),
          /* @__PURE__ */ jsx(
            Input,
            {
              id: "confirmPassword",
              type: "password",
              value: formData.confirmPassword,
              onChange: handleChange,
              required: true
            }
          )
        ] }),
        /* @__PURE__ */ jsx(Button, { type: "submit", className: "w-full", disabled: isLoading, children: isLoading ? "Creating Account..." : "Create Account" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-4 text-center text-sm", children: /* @__PURE__ */ jsx(Link, { href: "/login", className: "text-primary hover:underline", children: "Already have an account? Sign in" }) })
    ] })
  ] }) });
};
export {
  Register as default
};
