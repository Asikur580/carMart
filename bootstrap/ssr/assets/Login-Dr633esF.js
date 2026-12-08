import { jsxs, jsx } from "react/jsx-runtime";
import { useState } from "react";
import { I as Input, B as Button } from "./button-2vTAXPs7.js";
import { L as Label } from "./label-CNvk9rvV.js";
import { C as Card, a as CardContent } from "./card-Cu2A6tA2.js";
import { useForm } from "@inertiajs/react";
import { S as SeoHead } from "./SeoHead-B22vpE2p.js";
import { S as ShopLayout } from "./ShopLayout-DJPs5wk3.js";
import { ShieldCheck, MessageSquare, Key, Phone, ArrowRight, Lock, EyeOff, Eye } from "lucide-react";
import { u as useToast } from "./use-toast-CULJV9c_.js";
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
import "@radix-ui/react-dialog";
import "@radix-ui/react-scroll-area";
const Login = () => {
  useToast();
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
    } catch (error) {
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
    } catch (error) {
    } finally {
      setIsLoading(false);
    }
  };
  const handlePasswordLogin = (e) => {
    e.preventDefault();
    passwordForm.post(route("login"), {
      onSuccess: () => {
      },
      onError: (errors) => {
      }
    });
  };
  return /* @__PURE__ */ jsxs(ShopLayout, { children: [
    /* @__PURE__ */ jsx(SeoHead, { title: "Login | CarMart", robots: "noindex, nofollow" }),
    /* @__PURE__ */ jsx("main", { className: "min-h-[85vh] flex items-center justify-center p-4 py-16 bg-muted/50", children: /* @__PURE__ */ jsx(Card, { className: "w-full max-w-[440px] border-none shadow-[0_20px_50px_rgba(0,0,0,0.05)] rounded-[2.5rem] overflow-hidden bg-card", children: /* @__PURE__ */ jsxs(CardContent, { className: "p-8 md:p-12", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center mb-10 text-center", children: [
        /* @__PURE__ */ jsx("div", { className: "w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mb-6 shadow-inner", children: /* @__PURE__ */ jsx(ShieldCheck, { className: "w-10 h-10 text-primary" }) }),
        /* @__PURE__ */ jsxs("h1", { className: "text-3xl font-black italic tracking-tighter text-foreground uppercase", children: [
          "Welcome",
          " ",
          /* @__PURE__ */ jsx("span", { className: "text-primary", children: "Back" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-muted-foreground text-xs font-bold uppercase tracking-widest mt-2 px-6", children: "Choose your preferred secure login method" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex p-1.5 bg-muted/80 rounded-2xl mb-10 gap-1", children: [
        /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => {
              setLoginMode("otp");
              setOtpSent(false);
            },
            className: `flex-1 py-3 px-4 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${loginMode === "otp" ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:text-muted-foreground"}`,
            children: /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-center gap-2", children: [
              /* @__PURE__ */ jsx(MessageSquare, { className: "w-3.5 h-3.5" }),
              "OTP Login"
            ] })
          }
        ),
        /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => setLoginMode("password"),
            className: `flex-1 py-3 px-4 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${loginMode === "password" ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:text-muted-foreground"}`,
            children: /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-center gap-2", children: [
              /* @__PURE__ */ jsx(Key, { className: "w-3.5 h-3.5" }),
              "Password"
            ] })
          }
        )
      ] }),
      loginMode === "otp" ? /* @__PURE__ */ jsx("div", { className: "space-y-6", children: !otpSent ? /* @__PURE__ */ jsxs(
        "form",
        {
          onSubmit: handleSendOtp,
          className: "space-y-8",
          children: [
            /* @__PURE__ */ jsxs("div", { className: "space-y-3", children: [
              /* @__PURE__ */ jsx(Label, { className: "text-[10px] font-black uppercase tracking-widest text-primary ml-1", children: "Phone Number" }),
              /* @__PURE__ */ jsxs("div", { className: "relative group", children: [
                /* @__PURE__ */ jsx(Phone, { className: "absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" }),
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
                    className: "pl-12 h-14 bg-muted/50 border-border focus:border-primary focus:ring-primary/10 rounded-2xl text-lg font-black tracking-tight",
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
                className: "w-full h-14 bg-primary hover:bg-black text-white text-sm font-black uppercase tracking-widest rounded-2xl transition-all duration-300 shadow-xl shadow-primary/20 group",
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
          className: "space-y-8 animate-in fade-in slide-in-from-bottom-2",
          children: [
            /* @__PURE__ */ jsxs("div", { className: "space-y-3", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-end", children: [
                /* @__PURE__ */ jsx(Label, { className: "text-[10px] font-black uppercase tracking-widest text-primary ml-1", children: "Enter 6-Digit Code" }),
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setOtpSent(false),
                    className: "text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors",
                    children: "Change Number?"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "relative group", children: [
                /* @__PURE__ */ jsx(Lock, { className: "absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" }),
                /* @__PURE__ */ jsx(
                  Input,
                  {
                    type: "text",
                    placeholder: "Enter OTP",
                    maxLength: 6,
                    value: otpData.otp,
                    onChange: (e) => setOtpData({
                      ...otpData,
                      otp: e.target.value
                    }),
                    className: "pl-12 h-14 bg-muted/50 border-border focus:border-primary focus:ring-primary/10 rounded-2xl text-2xl font-black tracking-[0.4em] text-center",
                    required: true
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs("p", { className: "text-center text-[10px] font-bold text-muted-foreground uppercase tracking-widest", children: [
                "Code sent to ",
                otpData.phone
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsx(
                Button,
                {
                  type: "submit",
                  disabled: isLoading || otpData.otp.length !== 6,
                  className: "w-full h-14 bg-black hover:bg-primary text-white text-sm font-black uppercase tracking-widest rounded-2xl transition-all duration-300 shadow-xl",
                  children: isLoading ? "Verifying..." : "Verify & Continue"
                }
              ),
              timer > 0 ? /* @__PURE__ */ jsxs("p", { className: "text-center text-[10px] font-black text-muted-foreground uppercase", children: [
                "Resend in ",
                timer,
                "s"
              ] }) : /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  onClick: handleSendOtp,
                  className: "w-full text-[10px] font-black uppercase tracking-widest text-primary hover:underline",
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
          className: "space-y-6",
          children: [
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
                      value: passwordForm.data.login,
                      onChange: (e) => passwordForm.setData(
                        "login",
                        e.target.value
                      ),
                      className: `pl-12 h-14 bg-muted/50 border-border focus:border-primary focus:ring-primary/10 rounded-2xl text-sm font-black ${passwordForm.errors.login ? "border-red-500" : ""}`,
                      required: true
                    }
                  ),
                  passwordForm.errors.login && /* @__PURE__ */ jsx("p", { className: "text-[10px] text-red-500 font-bold mt-1 ml-1 uppercase", children: passwordForm.errors.login })
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "space-y-3", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsx(Label, { className: "text-[10px] font-black uppercase tracking-widest text-primary ml-1", children: "Password" }),
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      className: "text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-primary",
                      children: "Forgot?"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "relative group", children: [
                  /* @__PURE__ */ jsx(Lock, { className: "absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" }),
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
                      className: `pl-12 pr-12 h-14 bg-muted/50 border-border focus:border-primary focus:ring-primary/10 rounded-2xl text-sm font-black ${passwordForm.errors.password ? "border-red-500" : ""}`,
                      required: true
                    }
                  ),
                  passwordForm.errors.password && /* @__PURE__ */ jsx("p", { className: "text-[10px] text-red-500 font-bold mt-1 ml-1 uppercase", children: passwordForm.errors.password }),
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setShowPassword(
                        !showPassword
                      ),
                      className: "absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-muted-foreground",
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
                className: "w-full h-14 bg-primary hover:bg-black text-white text-sm font-black uppercase tracking-widest rounded-2xl transition-all duration-300 shadow-xl shadow-primary/20 group mt-4 overflow-hidden",
                children: /* @__PURE__ */ jsxs("span", { className: "relative z-10 flex items-center justify-center gap-2", children: [
                  passwordForm.processing ? "Securing Content..." : "Secure Login",
                  !passwordForm.processing && /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4 group-hover:translate-x-1 transition-transform" })
                ] })
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "mt-10 pt-8 border-t border-gray-50 text-center", children: /* @__PURE__ */ jsxs("p", { className: "text-[10px] font-black text-muted-foreground uppercase tracking-widest", children: [
        "Secure gateway provided by",
        " ",
        /* @__PURE__ */ jsx("span", { className: "text-primary", children: "CarMart v2.0" })
      ] }) })
    ] }) }) })
  ] });
};
export {
  Login as default
};
