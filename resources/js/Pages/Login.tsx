import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useForm } from "@inertiajs/react";
import { SeoHead } from "@/components/seo/SeoHead";
import { ShopLayout } from "@/Layouts/ShopLayout";
import {
    Phone,
    Lock,
    Eye,
    EyeOff,
    ShieldCheck,
    Key,
    ArrowRight,
    MessageSquare,
} from "lucide-react";
import axios from "axios";

const Login = () => {
    const [loginMode, setLoginMode] = useState<"otp" | "password">("otp");
    const [showPassword, setShowPassword] = useState(false);
    const [otpSent, setOtpSent] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [timer, setTimer] = useState(0);

    const passwordForm = useForm({
        login: "",
        password: "",
        remember: true,
    });

    const [otpData, setOtpData] = useState({
        phone: "",
        otp: "",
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
        }, 1000);
    };

    const handleSendOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!otpData.phone) return;

        setIsLoading(true);
        try {
            const response = await axios.post(route("auth.send-otp"), {
                phone: otpData.phone,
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

    const handleVerifyOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const response = await axios.post(
                route("auth.verify-otp"),
                otpData,
            );
            if (response.data.success) {
                window.location.href = response.data.redirect || "/";
            }
        } catch {
        } finally {
            setIsLoading(false);
        }
    };

    const handlePasswordLogin = (e: React.FormEvent) => {
        e.preventDefault();
        passwordForm.post(route("login"), {
            onSuccess: () => {},
            onError: () => {},
        });
    };

    return (
        <ShopLayout>
            <SeoHead title="Login | CarMart" robots="noindex, nofollow" />
            <main className="min-h-[82vh] flex items-center justify-center p-4 py-12 bg-background">
                <Card className="w-full max-w-[440px] border border-border shadow-lg rounded-2xl overflow-hidden bg-card">
                    {/* Obsidian Studio Top Cap */}
                    <div className="bg-[#111315] text-white px-6 py-8 text-center border-b border-white/10">
                        <div className="w-14 h-14 bg-primary/15 border border-primary/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <ShieldCheck className="w-7 h-7 text-primary" />
                        </div>
                        <h1 className="text-2xl font-extrabold tracking-tight text-white">
                            Welcome Back
                        </h1>
                        <p className="text-white/65 text-xs font-medium mt-1.5">
                            Sign in with phone OTP or your password
                        </p>
                    </div>

                    <CardContent className="p-6 md:p-8">
                        {/* Mode Toggle */}
                        <div className="flex p-1 bg-background border border-border rounded-xl mb-7 gap-1">
                            <button
                                type="button"
                                onClick={() => {
                                    setLoginMode("otp");
                                    setOtpSent(false);
                                }}
                                className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                                    loginMode === "otp"
                                        ? "bg-[#111315] text-white shadow-xs"
                                        : "text-muted-foreground hover:text-foreground"
                                }`}
                            >
                                <span className="flex items-center justify-center gap-1.5">
                                    <MessageSquare className="w-3.5 h-3.5" />
                                    OTP Login
                                </span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setLoginMode("password")}
                                className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                                    loginMode === "password"
                                        ? "bg-[#111315] text-white shadow-xs"
                                        : "text-muted-foreground hover:text-foreground"
                                }`}
                            >
                                <span className="flex items-center justify-center gap-1.5">
                                    <Key className="w-3.5 h-3.5" />
                                    Password
                                </span>
                            </button>
                        </div>

                        {loginMode === "otp" ? (
                            <div className="space-y-5">
                                {!otpSent ? (
                                    <form
                                        onSubmit={handleSendOtp}
                                        className="space-y-6"
                                    >
                                        <div className="space-y-2">
                                            <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                                                Phone Number
                                            </Label>
                                            <div className="relative group">
                                                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                                <Input
                                                    type="tel"
                                                    placeholder="01XXXXXXXXX"
                                                    value={otpData.phone}
                                                    onChange={(e) =>
                                                        setOtpData({
                                                            ...otpData,
                                                            phone: e.target
                                                                .value,
                                                        })
                                                    }
                                                    className="pl-10 h-12 bg-background border-border focus-visible:ring-primary rounded-xl text-base font-bold"
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <Button
                                            type="submit"
                                            disabled={
                                                isLoading || !otpData.phone
                                            }
                                            className="w-full h-12 bg-primary hover:bg-[#111315] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors group"
                                        >
                                            {isLoading
                                                ? "Sending..."
                                                : "Send Secure OTP"}
                                            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                        </Button>
                                    </form>
                                ) : (
                                    <form
                                        onSubmit={handleVerifyOtp}
                                        className="space-y-6 animate-in fade-in slide-in-from-bottom-2"
                                    >
                                        <div className="space-y-2">
                                            <div className="flex justify-between items-center">
                                                <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                                                    Enter 6-Digit Code
                                                </Label>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setOtpSent(false)
                                                    }
                                                    className="text-xs font-semibold text-primary hover:underline"
                                                >
                                                    Change Number
                                                </button>
                                            </div>
                                            <div className="relative group">
                                                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                                <Input
                                                    type="text"
                                                    placeholder="••••••"
                                                    maxLength={6}
                                                    value={otpData.otp}
                                                    onChange={(e) =>
                                                        setOtpData({
                                                            ...otpData,
                                                            otp: e.target.value,
                                                        })
                                                    }
                                                    className="pl-10 h-12 bg-background border-border focus-visible:ring-primary rounded-xl text-xl font-extrabold tracking-[0.35em] text-center"
                                                    required
                                                />
                                            </div>
                                            <p className="text-center text-xs text-muted-foreground">
                                                Code sent to {otpData.phone}
                                            </p>
                                        </div>
                                        <div className="space-y-3">
                                            <Button
                                                type="submit"
                                                disabled={
                                                    isLoading ||
                                                    otpData.otp.length !== 6
                                                }
                                                className="w-full h-12 bg-[#111315] hover:bg-primary text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors"
                                            >
                                                {isLoading
                                                    ? "Verifying..."
                                                    : "Verify & Continue"}
                                            </Button>
                                            {timer > 0 ? (
                                                <p className="text-center text-xs font-semibold text-muted-foreground">
                                                    Resend in {timer}s
                                                </p>
                                            ) : (
                                                <button
                                                    type="button"
                                                    onClick={handleSendOtp}
                                                    className="w-full text-xs font-bold text-primary hover:underline"
                                                >
                                                    Resend New Code
                                                </button>
                                            )}
                                        </div>
                                    </form>
                                )}
                            </div>
                        ) : (
                            <form
                                onSubmit={handlePasswordLogin}
                                className="space-y-5"
                            >
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                                            Phone or Email
                                        </Label>
                                        <div className="relative group">
                                            <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                            <Input
                                                type="text"
                                                placeholder="Enter Phone or Email"
                                                value={passwordForm.data.login}
                                                onChange={(e) =>
                                                    passwordForm.setData(
                                                        "login",
                                                        e.target.value,
                                                    )
                                                }
                                                className={`pl-10 h-12 bg-background border-border focus-visible:ring-primary rounded-xl text-sm font-semibold ${
                                                    passwordForm.errors.login
                                                        ? "border-primary"
                                                        : ""
                                                }`}
                                                required
                                            />
                                            {passwordForm.errors.login && (
                                                <p className="text-xs text-primary font-semibold mt-1">
                                                    {passwordForm.errors.login}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex justify-between">
                                            <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                                                Password
                                            </Label>
                                        </div>
                                        <div className="relative group">
                                            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                            <Input
                                                type={
                                                    showPassword
                                                        ? "text"
                                                        : "password"
                                                }
                                                placeholder="••••••••"
                                                value={
                                                    passwordForm.data.password
                                                }
                                                onChange={(e) =>
                                                    passwordForm.setData(
                                                        "password",
                                                        e.target.value,
                                                    )
                                                }
                                                className={`pl-10 pr-10 h-12 bg-background border-border focus-visible:ring-primary rounded-xl text-sm font-semibold ${
                                                    passwordForm.errors.password
                                                        ? "border-primary"
                                                        : ""
                                                }`}
                                                required
                                            />
                                            {passwordForm.errors.password && (
                                                <p className="text-xs text-primary font-semibold mt-1">
                                                    {
                                                        passwordForm.errors
                                                            .password
                                                    }
                                                </p>
                                            )}
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setShowPassword(
                                                        !showPassword,
                                                    )
                                                }
                                                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                            >
                                                {showPassword ? (
                                                    <EyeOff className="w-4 h-4" />
                                                ) : (
                                                    <Eye className="w-4 h-4" />
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <Button
                                    type="submit"
                                    disabled={passwordForm.processing}
                                    className="w-full h-12 bg-primary hover:bg-[#111315] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors group"
                                >
                                    <span className="flex items-center justify-center gap-2">
                                        {passwordForm.processing
                                            ? "Signing In..."
                                            : "Secure Login"}
                                        {!passwordForm.processing && (
                                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        )}
                                    </span>
                                </Button>
                            </form>
                        )}

                        <div className="mt-7 pt-5 border-t border-border text-center">
                            <p className="text-[11px] font-semibold text-muted-foreground">
                                Protected by{" "}
                                <span className="text-primary font-bold">
                                    CarMart Auth Studio
                                </span>
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </main>
        </ShopLayout>
    );
};

export default Login;
