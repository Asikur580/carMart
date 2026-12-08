import { jsxs, jsx } from "react/jsx-runtime";
import { useState } from "react";
import { I as Input, B as Button } from "./button-2vTAXPs7.js";
import { L as Label } from "./label-CNvk9rvV.js";
import { C as Card, a as CardContent } from "./card-Cu2A6tA2.js";
import { useForm } from "@inertiajs/react";
import { S as ShopLayout, a as SeoHead } from "./ShopLayout-61H_YGx-.js";
import { ShieldCheck, MessageSquare, Key, Phone, ArrowRight, Lock, EyeOff, Eye } from "lucide-react";
import axios from "axios";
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
import "./useAuth-BNR2KP9l.js";
import "./FlashHandler-BtZAzn05.js";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
import "./use-toast-CULJV9c_.js";
import "@radix-ui/react-scroll-area";
import "@radix-ui/react-dialog";
const Login = () => {
  const [loginMode, setLoginMode] = useState("otp");
  const [showPassword, setShowPassword] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [timer, setTimer] = useState(0);
  const passwordForm = useForm({
    login: "",
    password: "",
    remember: true
  });
  const [otpData, setOtpData] = useState({
    phone: "",
    otp: ""
  });
  const startTimer = () => {
    setTimer(60);
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1e3);
  };
  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!otpData.phone) return;
    setIsLoading(true);
    try {
      const response = await axios.post(route("auth.send-otp"), {
        phone: otpData.phone
      });
      if (response.data.success) {
        setOtpSent(true);
        startTimer();
        if (response.data.otp_preview) {
          console.log("OTP Preview:", response.data.otp_preview);
        }
      }
    } catch {
    } finally {
      setIsLoading(false);
    }
  };
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await axios.post(
        route("auth.verify-otp"),
        otpData
      );
      if (response.data.success) {
        window.location.href = response.data.redirect || "/";
      }
    } catch {
    } finally {
      setIsLoading(false);
    }
  };
  const handlePasswordLogin = (e) => {
    e.preventDefault();
    passwordForm.post(route("login"), {
      onSuccess: () => {
      },
      onError: () => {
      }
    });
  };
  return /* @__PURE__ */ jsxs(ShopLayout, { children: [
    /* @__PURE__ */ jsx(SeoHead, { title: "Login | CarMart", robots: "noindex, nofollow" }),
    /* @__PURE__ */ jsx("main", { className: "min-h-[82vh] flex items-center justify-center p-4 py-12 bg-background", children: /* @__PURE__ */ jsxs(Card, { className: "w-full max-w-[440px] border border-border shadow-lg rounded-2xl overflow-hidden bg-card", children: [
      /* @__PURE__ */ jsxs("div", { className: "bg-[#111315] text-white px-6 py-8 text-center border-b border-white/10", children: [
        /* @__PURE__ */ jsx("div", { className: "w-14 h-14 bg-primary/15 border border-primary/30 rounded-2xl flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsx(ShieldCheck, { className: "w-7 h-7 text-primary" }) }),
        /* @__PURE__ */ jsx("h1", { className: "text-2xl font-extrabold tracking-tight text-white", children: "Welcome Back" }),
        /* @__PURE__ */ jsx("p", { className: "text-white/65 text-xs font-medium mt-1.5", children: "Sign in with phone OTP or your password" })
      ] }),
      /* @__PURE__ */ jsxs(CardContent, { className: "p-6 md:p-8", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex p-1 bg-background border border-border rounded-xl mb-7 gap-1", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                setLoginMode("otp");
                setOtpSent(false);
              },
              className: `flex-1 py-2.5 px-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${loginMode === "otp" ? "bg-[#111315] text-white shadow-xs" : "text-muted-foreground hover:text-foreground"}`,
              children: /* @__PURE__ */ jsxs("span", { className: "flex items-center justify-center gap-1.5", children: [
                /* @__PURE__ */ jsx(MessageSquare, { className: "w-3.5 h-3.5" }),
                "OTP Login"
              ] })
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: () => setLoginMode("password"),
              className: `flex-1 py-2.5 px-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${loginMode === "password" ? "bg-[#111315] text-white shadow-xs" : "text-muted-foreground hover:text-foreground"}`,
              children: /* @__PURE__ */ jsxs("span", { className: "flex items-center justify-center gap-1.5", children: [
                /* @__PURE__ */ jsx(Key, { className: "w-3.5 h-3.5" }),
                "Password"
              ] })
            }
          )
        ] }),
        loginMode === "otp" ? /* @__PURE__ */ jsx("div", { className: "space-y-5", children: !otpSent ? /* @__PURE__ */ jsxs(
          "form",
          {
            onSubmit: handleSendOtp,
            className: "space-y-6",
            children: [
              /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsx(Label, { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground", children: "Phone Number" }),
                /* @__PURE__ */ jsxs("div", { className: "relative group", children: [
                  /* @__PURE__ */ jsx(Phone, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" }),
                  /* @__PURE__ */ jsx(
                    Input,
                    {
                      type: "tel",
                      placeholder: "01XXXXXXXXX",
                      value: otpData.phone,
                      onChange: (e) => setOtpData({
                        ...otpData,
                        phone: e.target.value
                      }),
                      className: "pl-10 h-12 bg-background border-border focus-visible:ring-primary rounded-xl text-base font-bold",
                      required: true
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxs(
                Button,
                {
                  type: "submit",
                  disabled: isLoading || !otpData.phone,
                  className: "w-full h-12 bg-primary hover:bg-[#111315] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors group",
                  children: [
                    isLoading ? "Sending..." : "Send Secure OTP",
                    /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" })
                  ]
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxs(
          "form",
          {
            onSubmit: handleVerifyOtp,
            className: "space-y-6 animate-in fade-in slide-in-from-bottom-2",
            children: [
              /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center", children: [
                  /* @__PURE__ */ jsx(Label, { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground", children: "Enter 6-Digit Code" }),
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setOtpSent(false),
                      className: "text-xs font-semibold text-primary hover:underline",
                      children: "Change Number"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "relative group", children: [
                  /* @__PURE__ */ jsx(Lock, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" }),
                  /* @__PURE__ */ jsx(
                    Input,
                    {
                      type: "text",
                      placeholder: "••••••",
                      maxLength: 6,
                      value: otpData.otp,
                      onChange: (e) => setOtpData({
                        ...otpData,
                        otp: e.target.value
                      }),
                      className: "pl-10 h-12 bg-background border-border focus-visible:ring-primary rounded-xl text-xl font-extrabold tracking-[0.35em] text-center",
                      required: true
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxs("p", { className: "text-center text-xs text-muted-foreground", children: [
                  "Code sent to ",
                  otpData.phone
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "space-y-3", children: [
                /* @__PURE__ */ jsx(
                  Button,
                  {
                    type: "submit",
                    disabled: isLoading || otpData.otp.length !== 6,
                    className: "w-full h-12 bg-[#111315] hover:bg-primary text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors",
                    children: isLoading ? "Verifying..." : "Verify & Continue"
                  }
                ),
                timer > 0 ? /* @__PURE__ */ jsxs("p", { className: "text-center text-xs font-semibold text-muted-foreground", children: [
                  "Resend in ",
                  timer,
                  "s"
                ] }) : /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    onClick: handleSendOtp,
                    className: "w-full text-xs font-bold text-primary hover:underline",
                    children: "Resend New Code"
                  }
                )
              ] })
            ]
          }
        ) }) : /* @__PURE__ */ jsxs(
          "form",
          {
            onSubmit: handlePasswordLogin,
            className: "space-y-5",
            children: [
              /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
                /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsx(Label, { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground", children: "Phone or Email" }),
                  /* @__PURE__ */ jsxs("div", { className: "relative group", children: [
                    /* @__PURE__ */ jsx(Phone, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" }),
                    /* @__PURE__ */ jsx(
                      Input,
                      {
                        type: "text",
                        placeholder: "Enter Phone or Email",
                        value: passwordForm.data.login,
                        onChange: (e) => passwordForm.setData(
                          "login",
                          e.target.value
                        ),
                        className: `pl-10 h-12 bg-background border-border focus-visible:ring-primary rounded-xl text-sm font-semibold ${passwordForm.errors.login ? "border-primary" : ""}`,
                        required: true
                      }
                    ),
                    passwordForm.errors.login && /* @__PURE__ */ jsx("p", { className: "text-xs text-primary font-semibold mt-1", children: passwordForm.errors.login })
                  ] })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsx("div", { className: "flex justify-between", children: /* @__PURE__ */ jsx(Label, { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground", children: "Password" }) }),
                  /* @__PURE__ */ jsxs("div", { className: "relative group", children: [
                    /* @__PURE__ */ jsx(Lock, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" }),
                    /* @__PURE__ */ jsx(
                      Input,
                      {
                        type: showPassword ? "text" : "password",
                        placeholder: "••••••••",
                        value: passwordForm.data.password,
                        onChange: (e) => passwordForm.setData(
                          "password",
                          e.target.value
                        ),
                        className: `pl-10 pr-10 h-12 bg-background border-border focus-visible:ring-primary rounded-xl text-sm font-semibold ${passwordForm.errors.password ? "border-primary" : ""}`,
                        required: true
                      }
                    ),
                    passwordForm.errors.password && /* @__PURE__ */ jsx("p", { className: "text-xs text-primary font-semibold mt-1", children: passwordForm.errors.password }),
                    /* @__PURE__ */ jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => setShowPassword(
                          !showPassword
                        ),
                        className: "absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground",
                        children: showPassword ? /* @__PURE__ */ jsx(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ jsx(Eye, { className: "w-4 h-4" })
                      }
                    )
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsx(
                Button,
                {
                  type: "submit",
                  disabled: passwordForm.processing,
                  className: "w-full h-12 bg-primary hover:bg-[#111315] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors group",
                  children: /* @__PURE__ */ jsxs("span", { className: "flex items-center justify-center gap-2", children: [
                    passwordForm.processing ? "Signing In..." : "Secure Login",
                    !passwordForm.processing && /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4 group-hover:translate-x-1 transition-transform" })
                  ] })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsx("div", { className: "mt-7 pt-5 border-t border-border text-center", children: /* @__PURE__ */ jsxs("p", { className: "text-[11px] font-semibold text-muted-foreground", children: [
          "Protected by",
          " ",
          /* @__PURE__ */ jsx("span", { className: "text-primary font-bold", children: "CarMart Auth Studio" })
        ] }) })
      ] })
    ] }) })
  ] });
};
export {
  Login as default
};
