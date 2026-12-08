import { useState } from "react";
import { Link, router } from "@inertiajs/react";
import {
    ChevronLeft,
    Package,
    CreditCard,
    MapPin,
    Phone,
    Mail,
    CheckCircle2,
    Clock,
    Truck,
    AlertCircle,
    Download,
} from "lucide-react";
import { ShopLayout } from "@/Layouts/ShopLayout";
import { SeoHead } from "@/components/seo/SeoHead";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface OrderItem {
    id: number;
    product_name: string;
    variant_name: string | null;
    quantity: number;
    unit_price: string;
    total_price: string;
    product: any;
    variant: any;
}

interface Order {
    id: number;
    order_number: string;
    customer_name: string;
    customer_phone: string;
    customer_email: string | null;
    shipping_address: string;
    subtotal: string;
    total_amount: string;
    payment_method: string;
    payment_status: string;
    order_status: string;
    status: string;
    order_date: string;
    created_at: string;
    cancel_reason: string | null;
    cancelled_by: number | null;
    canceller: any | null;
    items: OrderItem[];
}

interface Props {
    order: Order;
}

export default function OrderDetails({ order }: Props) {
    const getStatusColor = (status: string) => {
        switch (status?.toLowerCase()) {
            case "delivered":
            case "completed":
                return "bg-emerald-50 text-emerald-700 border-emerald-200";
            case "shipped":
                return "bg-indigo-50 text-indigo-700 border-indigo-200";
            case "processing":
                return "bg-blue-50 text-blue-700 border-blue-200";
            case "pending":
                return "bg-amber-50 text-amber-700 border-amber-200";
            case "cancelled":
                return "bg-red-50 text-red-700 border-red-200";
            default:
                return "bg-muted text-foreground border-border";
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status?.toLowerCase()) {
            case "delivered":
            case "completed":
                return <CheckCircle2 className="h-4 w-4 text-emerald-600" />;
            case "shipped":
                return <Truck className="h-4 w-4 text-indigo-600" />;
            case "processing":
                return <Package className="h-4 w-4 text-blue-600" />;
            case "pending":
                return <Clock className="h-4 w-4 text-amber-600" />;
            case "cancelled":
                return <AlertCircle className="h-4 w-4 text-red-600" />;
            default:
                return <Package className="h-4 w-4 text-muted-foreground" />;
        }
    };

    const [cancelModalOpen, setCancelModalOpen] = useState(false);
    const [cancelReason, setCancelReason] = useState("");

    const handleCancelOrder = () => {
        setCancelModalOpen(true);
    };

    const submitCancellation = () => {
        if (!cancelReason.trim()) return;

        router.post(
            route("account.orders.cancel", order.id),
            {
                reason: cancelReason,
            },
            {
                onSuccess: () => {
                    setCancelModalOpen(false);
                    setCancelReason("");
                },
                onError: () => {},
            },
        );
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString("en-US", {
            day: "numeric",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    return (
        <ShopLayout>
            <SeoHead
                title={`Order ${order.order_number} | CarMart`}
                robots="noindex, nofollow"
            />

            <div className="bg-background py-8 md:py-12 px-4 md:px-6 min-h-[75vh]">
                <div className="max-w-7xl mx-auto space-y-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-card rounded-2xl border border-border p-5 md:p-6 shadow-sm">
                        <div>
                            <Link
                                href={route("account.index")}
                                className="inline-flex items-center gap-1.5 text-xs font-bold text-muted-foreground hover:text-primary transition-colors mb-2 uppercase tracking-wider"
                            >
                                <ChevronLeft className="h-4 w-4" />
                                Back to Orders
                            </Link>
                            <h1 className="text-2xl md:text-3xl font-extrabold text-foreground tracking-tight">
                                Order #{order.order_number}
                            </h1>
                            <p className="text-muted-foreground text-xs md:text-sm mt-0.5">
                                Placed on {formatDate(order.created_at)}
                            </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-3">
                            {order.status.toLowerCase() === "pending" && (
                                <Button
                                    onClick={handleCancelOrder}
                                    variant="outline"
                                    className="rounded-xl border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 font-bold text-xs uppercase tracking-wider h-10 px-5 transition-all"
                                >
                                    Cancel Order
                                </Button>
                            )}
                            <span
                                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border flex items-center gap-2 ${getStatusColor(order.status)}`}
                            >
                                {getStatusIcon(order.status)}
                                {order.status}
                            </span>
                        </div>
                    </div>

                    {order.status.toLowerCase() === "cancelled" &&
                        order.cancel_reason && (
                            <div className="mb-6 bg-red-50 border border-red-200 rounded-2xl p-5 flex items-start gap-4">
                                <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center shrink-0">
                                    <AlertCircle className="h-5 w-5 text-red-600" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-red-900 text-sm mb-1">
                                        Cancellation Reason
                                        {order.canceller && (
                                            <span className="text-xs font-medium text-red-600 ml-2">
                                                (Cancelled by{" "}
                                                {order.canceller.name})
                                            </span>
                                        )}
                                    </h3>
                                    <p className="text-red-700 text-sm leading-relaxed">
                                        "{order.cancel_reason}"
                                    </p>
                                </div>
                            </div>
                        )}

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
                        {/* Order Items & Shipping/Payment */}
                        <div className="lg:col-span-8 space-y-6">
                            <div className="bg-card rounded-2xl shadow-sm border border-border p-6 md:p-8">
                                <h2 className="text-lg font-extrabold text-foreground mb-6 pb-4 border-b border-border flex items-center gap-3">
                                    <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                                        <Package className="h-4 w-4 text-primary" />
                                    </div>
                                    Order Items
                                </h2>

                                <div className="space-y-5">
                                    {order.items.map((item) => {
                                        const productUrl = item.product?.slug
                                            ? route(
                                                  "shop.product.show",
                                                  item.product.slug,
                                              )
                                            : "#";
                                        const imgPath = item.product
                                            ?.primary_image?.image_path
                                            ? item.product.primary_image.image_path.startsWith(
                                                  "http",
                                              ) ||
                                              item.product.primary_image.image_path.startsWith(
                                                  "/storage/",
                                              )
                                                ? item.product.primary_image
                                                      .image_path
                                                : `/storage/${item.product.primary_image.image_path}`
                                            : `https://placehold.co/200x200/f4f5f7/111315?text=${encodeURIComponent(item.product_name[0] || "P")}`;

                                        return (
                                            <div
                                                key={item.id}
                                                className="flex gap-4 md:gap-5 items-center"
                                            >
                                                <Link
                                                    href={productUrl}
                                                    className="w-18 h-18 md:w-20 md:h-20 bg-background rounded-xl overflow-hidden border border-border shrink-0 hover:border-primary transition-colors p-2"
                                                >
                                                    <img
                                                        src={imgPath}
                                                        alt={item.product_name}
                                                        className="w-full h-full object-contain"
                                                    />
                                                </Link>
                                                <div className="flex-1 min-w-0">
                                                    <Link
                                                        href={productUrl}
                                                        className="hover:text-primary transition-colors"
                                                    >
                                                        <h4 className="font-bold text-foreground leading-snug mb-1 truncate">
                                                            {item.product_name}
                                                        </h4>
                                                    </Link>
                                                    {item.variant_name && (
                                                        <p className="text-xs font-medium text-muted-foreground">
                                                            {item.variant_name}
                                                        </p>
                                                    )}
                                                    <p className="text-xs font-semibold text-muted-foreground mt-1">
                                                        ৳
                                                        {parseFloat(
                                                            item.unit_price,
                                                        ).toLocaleString()}{" "}
                                                        × {item.quantity}
                                                    </p>
                                                </div>
                                                <div className="text-right shrink-0">
                                                    <p className="font-extrabold text-foreground">
                                                        ৳
                                                        {parseFloat(
                                                            item.total_price,
                                                        ).toLocaleString()}
                                                    </p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                <Separator className="my-6" />

                                <div className="space-y-2.5 text-sm">
                                    <div className="flex justify-between text-muted-foreground">
                                        <span>Subtotal</span>
                                        <span className="font-bold text-foreground">
                                            ৳
                                            {parseFloat(
                                                order.subtotal,
                                            ).toLocaleString()}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-muted-foreground">
                                        <span>Delivery Fee</span>
                                        <span className="font-bold text-emerald-600">
                                            FREE
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-baseline pt-3 border-t border-border">
                                        <span className="text-base font-bold text-foreground">
                                            Total
                                        </span>
                                        <span className="text-2xl font-black text-primary">
                                            ৳
                                            {parseFloat(
                                                order.total_amount,
                                            ).toLocaleString()}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Shipping & Payment Cards */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-card rounded-2xl shadow-sm border border-border p-6">
                                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-primary mb-3 flex items-center gap-2">
                                        <MapPin className="h-4 w-4" />
                                        Shipping Address
                                    </h3>
                                    <p className="text-sm font-semibold text-foreground leading-relaxed">
                                        {order.customer_name}
                                        <br />
                                        <span className="font-normal text-muted-foreground">
                                            {order.shipping_address}
                                        </span>
                                        <br />
                                        <span className="text-xs font-bold text-foreground mt-1 inline-block">
                                            {order.customer_phone}
                                        </span>
                                    </p>
                                </div>

                                <div className="bg-card rounded-2xl shadow-sm border border-border p-6">
                                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-primary mb-3 flex items-center gap-2">
                                        <CreditCard className="h-4 w-4" />
                                        Payment Info
                                    </h3>
                                    <div className="space-y-3">
                                        <div>
                                            <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-0.5">
                                                Method
                                            </p>
                                            <p className="text-sm font-bold text-foreground">
                                                {order.payment_method === "cod"
                                                    ? "Cash on Delivery"
                                                    : "Online Payment"}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-1">
                                                Status
                                            </p>
                                            <Badge
                                                variant="outline"
                                                className={`rounded-full px-3 py-0.5 font-bold text-[10px] uppercase tracking-wider ${
                                                    order.payment_status ===
                                                    "paid"
                                                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                                        : "bg-amber-50 text-amber-700 border-amber-200"
                                                }`}
                                            >
                                                {order.payment_status}
                                            </Badge>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar Timeline & Support */}
                        <div className="lg:col-span-4 space-y-6">
                            <div className="bg-card rounded-2xl shadow-sm border border-border p-6 md:p-7">
                                <h3 className="text-xs font-extrabold uppercase tracking-wider text-muted-foreground mb-6">
                                    Order Timeline
                                </h3>
                                <div className="space-y-7 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-border">
                                    <div className="relative pl-9">
                                        <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-emerald-500 border-4 border-card shadow-xs" />
                                        <p className="text-xs font-bold uppercase tracking-wide text-foreground">
                                            Order Placed
                                        </p>
                                        <p className="text-[11px] text-muted-foreground mt-0.5">
                                            {formatDate(order.created_at)}
                                        </p>
                                    </div>

                                    <div className="relative pl-9">
                                        <div
                                            className={`absolute left-0 top-1 w-6 h-6 rounded-full border-4 border-card shadow-xs ${
                                                [
                                                    "processing",
                                                    "shipped",
                                                    "delivered",
                                                    "completed",
                                                ].includes(
                                                    order.status.toLowerCase(),
                                                )
                                                    ? "bg-emerald-500"
                                                    : "bg-border"
                                            }`}
                                        />
                                        <p className="text-xs font-bold uppercase tracking-wide text-foreground">
                                            Processing
                                        </p>
                                        <p className="text-[11px] text-muted-foreground mt-0.5">
                                            {[
                                                "processing",
                                                "shipped",
                                                "delivered",
                                                "completed",
                                            ].includes(
                                                order.status.toLowerCase(),
                                            )
                                                ? "In Progress"
                                                : order.status.toLowerCase() ===
                                                    "cancelled"
                                                  ? "Cancelled"
                                                  : "Waiting"}
                                        </p>
                                    </div>

                                    <div className="relative pl-9">
                                        <div
                                            className={`absolute left-0 top-1 w-6 h-6 rounded-full border-4 border-card shadow-xs ${
                                                [
                                                    "shipped",
                                                    "delivered",
                                                    "completed",
                                                ].includes(
                                                    order.status.toLowerCase(),
                                                )
                                                    ? "bg-emerald-500"
                                                    : "bg-border"
                                            }`}
                                        />
                                        <p className="text-xs font-bold uppercase tracking-wide text-foreground">
                                            Shipped
                                        </p>
                                        <p className="text-[11px] text-muted-foreground mt-0.5">
                                            {[
                                                "shipped",
                                                "delivered",
                                                "completed",
                                            ].includes(
                                                order.status.toLowerCase(),
                                            )
                                                ? "Out for Delivery"
                                                : "Waiting"}
                                        </p>
                                    </div>

                                    <div className="relative pl-9">
                                        <div
                                            className={`absolute left-0 top-1 w-6 h-6 rounded-full border-4 border-card shadow-xs ${
                                                [
                                                    "delivered",
                                                    "completed",
                                                ].includes(
                                                    order.status.toLowerCase(),
                                                )
                                                    ? "bg-emerald-500"
                                                    : order.status.toLowerCase() ===
                                                        "cancelled"
                                                      ? "bg-red-500"
                                                      : "bg-border"
                                            }`}
                                        />
                                        <p className="text-xs font-bold uppercase tracking-wide text-foreground">
                                            {order.status.toLowerCase() ===
                                            "cancelled"
                                                ? "Cancelled"
                                                : "Delivered"}
                                        </p>
                                        <p className="text-[11px] text-muted-foreground mt-0.5">
                                            {order.status.toLowerCase() ===
                                            "cancelled"
                                                ? "Order Cancelled"
                                                : [
                                                        "delivered",
                                                        "completed",
                                                    ].includes(
                                                        order.status.toLowerCase(),
                                                    )
                                                  ? "Handed to Customer"
                                                  : "Waiting"}
                                        </p>
                                    </div>
                                </div>

                                <Button
                                    onClick={() => {
                                        window.location.href = route(
                                            "account.orders.invoice",
                                            order.id,
                                        );
                                    }}
                                    className="w-full mt-8 h-12 bg-[#111315] hover:bg-primary text-white rounded-xl font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
                                >
                                    <Download className="h-4 w-4" />
                                    Download Invoice
                                </Button>
                            </div>

                            <div className="bg-[#111315] text-white rounded-2xl p-6 md:p-7 border border-white/10">
                                <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-2">
                                    Need Help?
                                </h4>
                                <p className="text-xs text-white/70 leading-relaxed mb-5">
                                    If you have any questions regarding your
                                    order, please reach out to our support studio.
                                </p>
                                <div className="space-y-3 text-xs font-semibold">
                                    <div className="flex items-center gap-2.5 text-white/90">
                                        <Phone className="h-4 w-4 text-primary" />
                                        <span>+880 1XXX-XXXXXX</span>
                                    </div>
                                    <div className="flex items-center gap-2.5 text-white/90">
                                        <Mail className="h-4 w-4 text-primary" />
                                        <span>support@carmart.com</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Dialog open={cancelModalOpen} onOpenChange={setCancelModalOpen}>
                <DialogContent className="sm:max-w-[425px] rounded-2xl">
                    <DialogHeader>
                        <DialogTitle className="text-xl font-extrabold">
                            Cancel{" "}
                            <span className="text-primary">Order</span>
                        </DialogTitle>
                    </DialogHeader>
                    <div className="py-3">
                        <Label
                            htmlFor="reason"
                            className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2 block"
                        >
                            Reason for Cancellation
                        </Label>
                        <Textarea
                            id="reason"
                            placeholder="Please tell us why you want to cancel..."
                            value={cancelReason}
                            onChange={(e) => setCancelReason(e.target.value)}
                            className="h-28 rounded-xl border-border focus:border-primary text-sm"
                        />
                    </div>
                    <DialogFooter className="gap-2 sm:gap-2">
                        <Button
                            variant="ghost"
                            onClick={() => setCancelModalOpen(false)}
                            className="font-bold text-xs uppercase tracking-wider rounded-xl h-11"
                        >
                            Keep Order
                        </Button>
                        <Button
                            onClick={submitCancellation}
                            className="bg-primary hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl h-11 px-6"
                        >
                            Confirm Cancel
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </ShopLayout>
    );
}
