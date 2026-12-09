import { useState, useMemo, useEffect, useRef } from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import {
    Search,
    ShoppingCart,
    Plus,
    Minus,
    Trash2,
    CreditCard,
    UserPlus,
    X,
    LayoutDashboard,
    Clock,
    ScanBarcode,
    LayoutGrid,
    List,
    Receipt,
    Banknote,
    Smartphone,
    Building2,
    Wallet,
    CheckCircle2,
    Maximize2,
    Minimize2,
    FileText,
    Printer,
    UserCheck,
    Package,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

interface Customer {
    id: number;
    name: string;
    phone: string | null;
}

interface Category {
    id: number;
    name: string;
}

interface VariantAttribute {
    id: number;
    value: string;
    attribute: { name: string };
}

interface ProductVariant {
    id: number;
    sku: string | null;
    barcode: string | null;
    price: number;
    stock: number;
    attribute_values: VariantAttribute[];
    images: { id: number; image_path: string }[];
}

interface Product {
    id: number;
    name: string;
    product_type: "simple" | "variant";
    barcode: string | null;
    sku: string | null;
    base_price: number | null;
    stock: number;
    category?: Category;
    brand?: { id: number; name: string } | null;
    unit?: { abbreviation: string };
    images: { id: number; image_path: string; is_primary: boolean }[];
    variants: ProductVariant[];
}

interface CartItem {
    id: string;
    product_id: number;
    variant_id: number | null;
    name: string;
    variant_name: string;
    price: number;
    quantity: number;
    max_stock: number;
    image: string | null;
}

interface ReceiptSnapshot {
    items: CartItem[];
    customerName: string;
    customerPhone: string;
    paymentMethod: string;
    subtotal: number;
    discountAmount: number;
    taxAmount: number;
    total: number;
    paidAmount: number;
    changeAmount: number;
    timestamp: string;
}

interface PageProps {
    customers: Customer[];
    categories: Category[];
    products: Product[];
}

const PAYMENT_METHODS = [
    { id: "cash", label: "Cash", icon: Banknote },
    { id: "card", label: "Card", icon: CreditCard },
    { id: "mobile_banking", label: "bKash / Nagad", icon: Smartphone },
    { id: "bank_transfer", label: "Bank", icon: Building2 },
    { id: "credit", label: "Due / Credit", icon: Wallet },
] as const;

export default function PosIndex({
    customers = [],
    categories = [],
    products = [],
}: PageProps) {
    const { toast } = useToast();
    const searchInputRef = useRef<HTMLInputElement>(null);

    // UI State
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategoryId, setSelectedCategoryId] = useState<
        number | "all"
    >("all");
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
    const [mobileTab, setMobileTab] = useState<"catalog" | "cart">("catalog");
    const [cart, setCart] = useState<CartItem[]>([]);
    const [isNewCustomer, setIsNewCustomer] = useState(false);
    const [customerSearch, setCustomerSearch] = useState("");
    const [customerDropdownOpen, setCustomerDropdownOpen] = useState(false);
    const [showNoteField, setShowNoteField] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [clockDisplay, setClockDisplay] = useState<{
        time: string;
        date: string;
    }>({ time: "", date: "" });

    // Variant selector dialog
    const [variantProduct, setVariantProduct] = useState<Product | null>(null);

    // Completed receipt preview modal
    const [lastReceipt, setLastReceipt] = useState<ReceiptSnapshot | null>(
        null,
    );

    const { data, setData, post, processing, reset, errors, transform } =
        useForm({
            customer_id: "",
            customer_name: "",
            customer_phone: "",
            payment_method: "cash",
            discount: 0,
            discount_type: "percentage" as "percentage" | "fixed",
            tax_percentage: 0,
            paid_amount: 0,
            note: "",
            items: [] as any[],
        });

    // SSR-safe live clock
    useEffect(() => {
        const updateClock = () => {
            const now = new Date();
            setClockDisplay({
                time: now.toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                }),
                date: now.toLocaleDateString("en-US", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                }),
            });
        };
        updateClock();
        const timer = setInterval(updateClock, 15000);
        return () => clearInterval(timer);
    }, []);

    // Focus scanner & keyboard shortcuts (F2 / '/' to focus search, Esc to clear)
    useEffect(() => {
        searchInputRef.current?.focus();

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "F2") {
                e.preventDefault();
                searchInputRef.current?.focus();
                searchInputRef.current?.select();
            } else if (
                e.key === "/" &&
                document.activeElement?.tagName !== "INPUT" &&
                document.activeElement?.tagName !== "TEXTAREA"
            ) {
                e.preventDefault();
                searchInputRef.current?.focus();
            } else if (
                e.key === "Escape" &&
                document.activeElement === searchInputRef.current
            ) {
                setSearchQuery("");
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    const toggleFullscreen = () => {
        if (typeof document === "undefined") return;
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(() => {});
            setIsFullscreen(true);
        } else {
            document.exitFullscreen().catch(() => {});
            setIsFullscreen(false);
        }
    };

    const filteredProducts = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return products.filter((p) => {
            const matchesCategory =
                selectedCategoryId === "all" ||
                p.category?.id === selectedCategoryId;

            if (!matchesCategory) return false;
            if (!q) return true;

            const matchesBasic =
                p.name.toLowerCase().includes(q) ||
                (p.barcode && p.barcode.toLowerCase().includes(q)) ||
                (p.sku && p.sku.toLowerCase().includes(q));

            const matchesVariant = p.variants?.some(
                (v) =>
                    (v.sku && v.sku.toLowerCase().includes(q)) ||
                    (v.barcode && v.barcode.toLowerCase().includes(q)),
            );

            return matchesBasic || matchesVariant;
        });
    }, [products, searchQuery, selectedCategoryId]);

    const filteredCustomers = useMemo(() => {
        const q = customerSearch.trim().toLowerCase();
        if (!q) return customers.slice(0, 40);
        return customers
            .filter(
                (c) =>
                    c.name.toLowerCase().includes(q) ||
                    (c.phone && c.phone.toLowerCase().includes(q)),
            )
            .slice(0, 40);
    }, [customers, customerSearch]);

    const selectedCustomer = useMemo(
        () =>
            customers.find((c) => c.id.toString() === data.customer_id) || null,
        [customers, data.customer_id],
    );

    // Exact barcode scan auto-add
    useEffect(() => {
        const code = searchQuery.trim();
        if (!code || code.length < 3) return;

        let matchedProduct: Product | null = null;
        let matchedVariant: ProductVariant | null = null;

        for (const p of products) {
            if (p.product_type === "simple" && p.barcode === code) {
                matchedProduct = p;
                break;
            } else if (p.product_type === "variant") {
                const variant = p.variants.find((v) => v.barcode === code);
                if (variant) {
                    matchedProduct = p;
                    matchedVariant = variant;
                    break;
                }
            }
        }

        if (matchedProduct) {
            addToCart(matchedProduct, matchedVariant);
            setSearchQuery("");
        }
    }, [searchQuery, products]);

    const getPrimaryImage = (p: Product) => {
        const primary = p.images?.find((i) => i.is_primary);
        return primary?.image_path || p.images?.[0]?.image_path || null;
    };

    const getImageUrl = (path: string | null | undefined) => {
        if (!path) return null;
        if (path.startsWith("http") || path.startsWith("/storage/")) return path;
        return `/storage/${path}`;
    };

    const getProductStock = (product: Product) => {
        if (product.product_type === "variant" && product.variants?.length) {
            return product.variants.reduce(
                (sum, v) => sum + Number(v.stock || 0),
                0,
            );
        }
        return Number(product.stock || 0);
    };

    const handleProductClick = (product: Product) => {
        const totalStock = getProductStock(product);
        if (totalStock <= 0) {
            toast({
                variant: "destructive",
                title: "Out of stock",
                description: `${product.name} is currently out of stock.`,
            });
            return;
        }

        if (
            product.product_type === "variant" &&
            product.variants.length > 1
        ) {
            setVariantProduct(product);
            return;
        }

        if (
            product.product_type === "variant" &&
            product.variants.length === 1
        ) {
            addToCart(product, product.variants[0]);
            return;
        }

        addToCart(product, null);
    };

    const addToCart = (
        product: Product,
        variant: ProductVariant | null = null,
    ) => {
        if (product.product_type === "variant" && !variant) {
            if (product.variants.length > 0) {
                variant = product.variants[0];
            } else {
                return;
            }
        }

        const cartItemId = variant ? `v_${variant.id}` : `p_${product.id}`;
        const price = variant ? variant.price : product.base_price || 0;
        const maxStock = variant ? Number(variant.stock) : Number(product.stock);

        if (maxStock <= 0) {
            toast({
                variant: "destructive",
                title: "Out of stock",
                description: `${product.name} has no available stock.`,
            });
            return;
        }

        const variantName = variant
            ? variant.attribute_values.map((av) => av.value).join(" - ")
            : "";

        const imagePath =
            variant?.images?.[0]?.image_path || getPrimaryImage(product);

        let hitLimit = false;
        setCart((prev) => {
            const existing = prev.find((item) => item.id === cartItemId);
            if (existing) {
                if (existing.quantity >= maxStock) {
                    hitLimit = true;
                    return prev;
                }
                return prev.map((item) =>
                    item.id === cartItemId
                        ? { ...item, quantity: item.quantity + 1 }
                        : item,
                );
            }

            return [
                ...prev,
                {
                    id: cartItemId,
                    product_id: product.id,
                    variant_id: variant?.id || null,
                    name: product.name,
                    variant_name: variantName,
                    price: Number(price),
                    quantity: 1,
                    max_stock: maxStock,
                    image: imagePath,
                },
            ];
        });

        if (hitLimit) {
            toast({
                variant: "destructive",
                title: "Maximum stock reached",
                description: `Only ${maxStock} units of ${product.name} available.`,
            });
        }
    };

    const updateQuantity = (id: string, delta: number) => {
        setCart((prev) =>
            prev.map((item) => {
                if (item.id === id) {
                    const newQty = item.quantity + delta;
                    if (newQty > item.max_stock) {
                        toast({
                            variant: "destructive",
                            title: "Stock limit reached",
                            description: `Max ${item.max_stock} units available.`,
                        });
                        return item;
                    }
                    return { ...item, quantity: Math.max(1, newQty) };
                }
                return item;
            }),
        );
    };

    const setExactQuantity = (id: string, qty: number) => {
        setCart((prev) =>
            prev.map((item) => {
                if (item.id === id) {
                    const clamped = Math.max(
                        1,
                        Math.min(item.max_stock, Math.floor(qty || 1)),
                    );
                    return { ...item, quantity: clamped };
                }
                return item;
            }),
        );
    };

    const removeFromCart = (id: string) => {
        setCart((prev) => prev.filter((item) => item.id !== id));
    };

    // Exact calculation parity with PosController::store
    const subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
    );
    const rawDiscount = Math.max(0, Number(data.discount || 0));
    const discountAmount =
        data.discount_type === "percentage"
            ? (subtotal * Math.min(100, rawDiscount)) / 100
            : Math.min(subtotal, rawDiscount);
    const totalBeforeTax = Math.max(0, subtotal - discountAmount);
    const taxRate = Math.max(0, Number(data.tax_percentage || 0));
    const taxAmount = (totalBeforeTax * taxRate) / 100;
    const total = Math.max(0, Math.round((totalBeforeTax + taxAmount) * 100) / 100);
    const totalItemsCount = cart.reduce((sum, i) => sum + i.quantity, 0);
    const changeReturn = Math.max(0, (Number(data.paid_amount) || 0) - total);

    const handleCheckout = () => {
        if (cart.length === 0) return;

        if (!isNewCustomer && !data.customer_id) {
            toast({
                variant: "destructive",
                title: "Select a customer",
                description:
                    "Please choose an existing customer or click 'New Customer' to enter a phone number.",
            });
            return;
        }

        if (isNewCustomer && !data.customer_phone.trim()) {
            toast({
                variant: "destructive",
                title: "Phone number required",
                description:
                    "Please enter a phone number for the new customer.",
            });
            return;
        }

        const snapshot: ReceiptSnapshot = {
            items: [...cart],
            customerName: isNewCustomer
                ? data.customer_name || data.customer_phone
                : selectedCustomer?.name || "Customer",
            customerPhone: isNewCustomer
                ? data.customer_phone
                : selectedCustomer?.phone || "",
            paymentMethod: data.payment_method,
            subtotal,
            discountAmount,
            taxAmount,
            total,
            paidAmount: Number(data.paid_amount || total),
            changeAmount: changeReturn,
            timestamp: new Date().toLocaleString(),
        };

        const payloadItems = cart.map((c) => ({
            product_id: c.product_id,
            variant_id: c.variant_id,
            quantity: c.quantity,
            unit_price: c.price,
        }));

        transform((oldData) => ({
            ...oldData,
            items: payloadItems,
        }));

        post(route("pos.store"), {
            onSuccess: (page) => {
                if (!(page.props.flash as any)?.error) {
                    setLastReceipt(snapshot);
                    setCart([]);
                    reset();
                    setIsNewCustomer(false);
                    setCustomerSearch("");
                    setShowNoteField(false);
                    setMobileTab("catalog");
                    searchInputRef.current?.focus();
                }
            },
            onError: () => {},
        });
    };

    const handleResetOrder = () => {
        setCart([]);
        reset();
        setIsNewCustomer(false);
        setCustomerSearch("");
        setShowNoteField(false);
        searchInputRef.current?.focus();
    };

    return (
        <TooltipProvider>
            <div className="flex flex-col h-screen bg-background overflow-hidden font-sans selection:bg-primary/10 selection:text-primary">
                <Head title="POS Terminal | CarMart Studio" />

                {/* Top Obsidian POS Bar */}
                <header className="sticky top-0 z-50 bg-[#111315] text-white h-16 flex items-center justify-between px-4 md:px-6 shrink-0 border-b border-white/10 shadow-md">
                    <div className="flex items-center gap-3 md:gap-5">
                        <Link
                            href={route("dashboard")}
                            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-primary transition-colors border border-white/10 text-xs font-bold"
                        >
                            <LayoutDashboard className="h-4 w-4" />
                            <span className="hidden sm:inline">Dashboard</span>
                        </Link>

                        <Link
                            href={route("orders.index")}
                            className="hidden md:inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/10 text-xs font-semibold text-white/85"
                        >
                            <Receipt className="h-4 w-4 text-primary" />
                            <span>Orders</span>
                        </Link>

                        <div className="flex items-center gap-2.5 border-l border-white/10 pl-3 md:pl-5">
                            <div className="w-8 h-8 rounded-lg border-2 border-primary flex items-center justify-center shrink-0">
                                <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                            </div>
                            <div>
                                <h1 className="text-sm md:text-base font-extrabold leading-tight tracking-tight">
                                    Car<span className="text-primary">Mart</span>{" "}
                                    <span className="text-white/80 font-semibold">
                                        POS
                                    </span>
                                </h1>
                                <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                    Scanner Ready
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 md:gap-5">
                        {clockDisplay.time && (
                            <div className="hidden sm:flex flex-col items-end">
                                <div className="text-xs md:text-sm font-bold flex items-center gap-1.5 text-white">
                                    <Clock className="h-3.5 w-3.5 text-primary" />
                                    {clockDisplay.time}
                                </div>
                                <div className="text-[10px] font-medium text-white/55">
                                    {clockDisplay.date}
                                </div>
                            </div>
                        )}

                        <Tooltip>
                            <TooltipTrigger asChild>
                                <button
                                    type="button"
                                    onClick={toggleFullscreen}
                                    className="h-9 w-9 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/80 transition-colors"
                                >
                                    {isFullscreen ? (
                                        <Minimize2 className="h-4 w-4" />
                                    ) : (
                                        <Maximize2 className="h-4 w-4" />
                                    )}
                                </button>
                            </TooltipTrigger>
                            <TooltipContent>
                                {isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
                            </TooltipContent>
                        </Tooltip>
                    </div>
                </header>

                {/* Mobile Switch Tabs */}
                <div className="lg:hidden flex border-b border-border bg-card px-3 py-2 gap-2 shrink-0">
                    <button
                        type="button"
                        onClick={() => setMobileTab("catalog")}
                        className={`flex-1 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors ${
                            mobileTab === "catalog"
                                ? "bg-[#111315] text-white"
                                : "bg-background text-muted-foreground"
                        }`}
                    >
                        <LayoutGrid className="h-4 w-4" />
                        Products ({filteredProducts.length})
                    </button>
                    <button
                        type="button"
                        onClick={() => setMobileTab("cart")}
                        className={`flex-1 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors ${
                            mobileTab === "cart"
                                ? "bg-primary text-white"
                                : "bg-background text-muted-foreground"
                        }`}
                    >
                        <ShoppingCart className="h-4 w-4" />
                        Cart ({totalItemsCount})
                    </button>
                </div>

                {/* Split POS Workspace */}
                <div className="flex flex-1 overflow-hidden">
                    {/* LEFT: Product Discovery Panel */}
                    <div
                        className={`flex-1 min-w-0 flex-col bg-background ${
                            mobileTab === "catalog" ? "flex" : "hidden lg:flex"
                        }`}
                    >
                        {/* Search + View Toggle + Category Chips */}
                        <div className="p-4 bg-card border-b border-border space-y-3 shrink-0">
                            <div className="flex items-center gap-3">
                                <div className="relative flex-1">
                                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        ref={searchInputRef}
                                        className="pl-10 pr-24 h-11 bg-background border-border rounded-xl focus-visible:ring-primary text-sm font-medium"
                                        placeholder="Search by product name, SKU, or scan barcode (F2)..."
                                        value={searchQuery}
                                        onChange={(e) =>
                                            setSearchQuery(e.target.value)
                                        }
                                    />
                                    <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                                        {searchQuery && (
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setSearchQuery("")
                                                }
                                                className="p-1 text-muted-foreground hover:text-foreground"
                                            >
                                                <X className="h-4 w-4" />
                                            </button>
                                        )}
                                        <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground bg-card px-2 py-1 rounded-md border border-border">
                                            <ScanBarcode className="h-3 w-3 text-primary" />
                                            F2
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-center bg-background border border-border rounded-xl p-1 shrink-0">
                                    <button
                                        type="button"
                                        aria-label="Grid view"
                                        onClick={() => setViewMode("grid")}
                                        className={`p-2 rounded-lg transition-colors ${
                                            viewMode === "grid"
                                                ? "bg-[#111315] text-white"
                                                : "text-muted-foreground hover:text-foreground"
                                        }`}
                                    >
                                        <LayoutGrid className="h-4 w-4" />
                                    </button>
                                    <button
                                        type="button"
                                        aria-label="List view"
                                        onClick={() => setViewMode("list")}
                                        className={`p-2 rounded-lg transition-colors ${
                                            viewMode === "list"
                                                ? "bg-[#111315] text-white"
                                                : "text-muted-foreground hover:text-foreground"
                                        }`}
                                    >
                                        <List className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>

                            {/* Category Filter Bar */}
                            <div className="flex items-center gap-2 overflow-x-auto pb-0.5 scrollbar-none">
                                <button
                                    type="button"
                                    onClick={() => setSelectedCategoryId("all")}
                                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors shrink-0 border ${
                                        selectedCategoryId === "all"
                                            ? "bg-[#111315] text-white border-[#111315]"
                                            : "bg-background text-muted-foreground border-border hover:border-primary hover:text-primary"
                                    }`}
                                >
                                    All ({products.length})
                                </button>
                                {categories.map((cat) => (
                                    <button
                                        key={cat.id}
                                        type="button"
                                        onClick={() =>
                                            setSelectedCategoryId(cat.id)
                                        }
                                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors shrink-0 border ${
                                            selectedCategoryId === cat.id
                                                ? "bg-primary text-white border-primary"
                                                : "bg-background text-muted-foreground border-border hover:border-primary hover:text-primary"
                                        }`}
                                    >
                                        {cat.name}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Product Catalog Scroll Area */}
                        <ScrollArea className="flex-1">
                            <div className="p-4">
                                {filteredProducts.length === 0 ? (
                                    <div className="py-20 flex flex-col items-center justify-center text-center bg-card rounded-2xl border border-dashed border-border">
                                        <div className="w-14 h-14 bg-background border border-border rounded-2xl flex items-center justify-center mb-3">
                                            <Search className="h-6 w-6 text-muted-foreground/50" />
                                        </div>
                                        <p className="font-bold text-foreground">
                                            No matching products found
                                        </p>
                                        <p className="text-xs text-muted-foreground mt-1">
                                            Try clearing your search or switching
                                            categories.
                                        </p>
                                    </div>
                                ) : viewMode === "grid" ? (
                                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-3.5">
                                        {filteredProducts.map((product) => {
                                            const price =
                                                product.product_type ===
                                                "simple"
                                                    ? product.base_price
                                                    : product.variants?.[0]
                                                          ?.price ||
                                                      product.base_price;
                                            const stock =
                                                getProductStock(product);
                                            const outOfStock = stock <= 0;
                                            const lowStock =
                                                stock > 0 && stock <= 5;
                                            const imgUrl = getImageUrl(
                                                getPrimaryImage(product),
                                            );

                                            return (
                                                <button
                                                    type="button"
                                                    key={product.id}
                                                    disabled={outOfStock}
                                                    onClick={() =>
                                                        handleProductClick(
                                                            product,
                                                        )
                                                    }
                                                    className={`group text-left bg-card rounded-2xl border border-border p-3 transition-all flex flex-col justify-between gap-2.5 ${
                                                        outOfStock
                                                            ? "opacity-55 cursor-not-allowed"
                                                            : "hover:border-primary/50 hover:shadow-md active:scale-[0.98]"
                                                    }`}
                                                >
                                                    <div>
                                                        <div className="relative aspect-[4/3] w-full rounded-xl bg-background border border-border/60 overflow-hidden mb-2.5 flex items-center justify-center p-2">
                                                            {imgUrl ? (
                                                                <img
                                                                    src={imgUrl}
                                                                    alt={
                                                                        product.name
                                                                    }
                                                                    loading="lazy"
                                                                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                                                                />
                                                            ) : (
                                                                <Package className="h-8 w-8 text-muted-foreground/30" />
                                                            )}

                                                            <span
                                                                className={`absolute top-2 left-2 px-2 py-0.5 rounded-md text-[10px] font-bold ${
                                                                    outOfStock
                                                                        ? "bg-red-100 text-red-700"
                                                                        : lowStock
                                                                          ? "bg-amber-100 text-amber-800"
                                                                          : "bg-emerald-100 text-emerald-800"
                                                                }`}
                                                            >
                                                                {outOfStock
                                                                    ? "Out"
                                                                    : `${stock} left`}
                                                            </span>

                                                            {product.product_type ===
                                                                "variant" &&
                                                                product.variants
                                                                    .length >
                                                                    1 && (
                                                                    <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-[#111315]/85 text-white text-[9px] font-bold uppercase tracking-wider">
                                                                        {
                                                                            product
                                                                                .variants
                                                                                .length
                                                                        }{" "}
                                                                        Variants
                                                                    </span>
                                                                )}
                                                        </div>

                                                        <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground truncate">
                                                            {product.category
                                                                ?.name ||
                                                                product.sku ||
                                                                `#${product.id}`}
                                                        </p>
                                                        <h3 className="text-xs md:text-sm font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug mt-0.5">
                                                            {product.name}
                                                        </h3>
                                                    </div>

                                                    <div className="flex items-center justify-between pt-2 border-t border-border/70">
                                                        <span className="text-sm md:text-base font-extrabold text-foreground">
                                                            ৳
                                                            {Number(
                                                                price || 0,
                                                            ).toLocaleString()}
                                                        </span>
                                                        <span className="h-7 w-7 rounded-lg bg-background group-hover:bg-primary group-hover:text-white border border-border group-hover:border-primary flex items-center justify-center transition-colors">
                                                            <Plus className="h-3.5 w-3.5" />
                                                        </span>
                                                    </div>
                                                </button>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <div className="bg-card rounded-2xl border border-border overflow-hidden divide-y divide-border">
                                        {filteredProducts.map((product) => {
                                            const price =
                                                product.product_type ===
                                                "simple"
                                                    ? product.base_price
                                                    : product.variants?.[0]
                                                          ?.price ||
                                                      product.base_price;
                                            const stock =
                                                getProductStock(product);
                                            const outOfStock = stock <= 0;
                                            const imgUrl = getImageUrl(
                                                getPrimaryImage(product),
                                            );

                                            return (
                                                <button
                                                    type="button"
                                                    key={product.id}
                                                    disabled={outOfStock}
                                                    onClick={() =>
                                                        handleProductClick(
                                                            product,
                                                        )
                                                    }
                                                    className={`w-full text-left flex items-center justify-between gap-4 px-4 py-3 transition-colors ${
                                                        outOfStock
                                                            ? "opacity-55 cursor-not-allowed"
                                                            : "hover:bg-background"
                                                    }`}
                                                >
                                                    <div className="flex items-center gap-3.5 min-w-0">
                                                        <div className="w-11 h-11 rounded-xl bg-background border border-border flex items-center justify-center p-1 shrink-0 overflow-hidden">
                                                            {imgUrl ? (
                                                                <img
                                                                    src={imgUrl}
                                                                    alt={
                                                                        product.name
                                                                    }
                                                                    className="w-full h-full object-contain"
                                                                />
                                                            ) : (
                                                                <Package className="h-5 w-5 text-muted-foreground/40" />
                                                            )}
                                                        </div>
                                                        <div className="min-w-0">
                                                            <h3 className="text-sm font-bold text-foreground truncate">
                                                                {product.name}
                                                            </h3>
                                                            <div className="flex items-center gap-2.5 text-[11px] text-muted-foreground mt-0.5">
                                                                <span
                                                                    className={`font-semibold ${
                                                                        outOfStock
                                                                            ? "text-red-600"
                                                                            : "text-emerald-600"
                                                                    }`}
                                                                >
                                                                    {stock} in
                                                                    stock
                                                                </span>
                                                                <span>•</span>
                                                                <span>
                                                                    SKU:{" "}
                                                                    {product.sku ||
                                                                        `#${product.id}`}
                                                                </span>
                                                                {product.product_type ===
                                                                    "variant" && (
                                                                    <>
                                                                        <span>
                                                                            •
                                                                        </span>
                                                                        <span className="text-primary font-semibold">
                                                                            {
                                                                                product
                                                                                    .variants
                                                                                    .length
                                                                            }{" "}
                                                                            variants
                                                                        </span>
                                                                    </>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center gap-3 shrink-0">
                                                        <span className="text-sm font-extrabold text-foreground">
                                                            ৳
                                                            {Number(
                                                                price || 0,
                                                            ).toLocaleString()}
                                                        </span>
                                                        <span className="h-8 w-8 rounded-lg bg-background border border-border flex items-center justify-center text-foreground">
                                                            <Plus className="h-4 w-4" />
                                                        </span>
                                                    </div>
                                                </button>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        </ScrollArea>
                    </div>

                    {/* RIGHT: Checkout Register Panel */}
                    <div
                        className={`w-full lg:w-[430px] xl:w-[460px] flex-col bg-card border-l border-border z-10 shrink-0 overflow-hidden ${
                            mobileTab === "cart" ? "flex" : "hidden lg:flex"
                        }`}
                    >
                        {/* Customer Bar */}
                        <div className="p-4 bg-card border-b border-border space-y-2.5 shrink-0">
                            <div className="flex items-center justify-between">
                                <span className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-muted-foreground">
                                    {isNewCustomer ? (
                                        <UserPlus className="h-3.5 w-3.5 text-primary" />
                                    ) : (
                                        <UserCheck className="h-3.5 w-3.5 text-primary" />
                                    )}
                                    {isNewCustomer
                                        ? "New Walk-In Customer"
                                        : "Select Customer"}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsNewCustomer(!isNewCustomer);
                                        setCustomerDropdownOpen(false);
                                        setData({
                                            ...data,
                                            customer_id: "",
                                            customer_name: "",
                                            customer_phone: "",
                                        });
                                    }}
                                    className={`px-3 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-colors border ${
                                        isNewCustomer
                                            ? "bg-[#111315] text-white border-[#111315]"
                                            : "bg-primary/10 text-primary border-primary/20 hover:bg-primary hover:text-white"
                                    }`}
                                >
                                    {isNewCustomer
                                        ? "Existing List"
                                        : "+ New Customer"}
                                </button>
                            </div>

                            {isNewCustomer ? (
                                <div className="grid grid-cols-2 gap-2">
                                    <Input
                                        placeholder="Name (Optional)"
                                        className="h-10 bg-background border-border rounded-xl text-xs font-semibold"
                                        value={data.customer_name}
                                        onChange={(e) =>
                                            setData(
                                                "customer_name",
                                                e.target.value,
                                            )
                                        }
                                    />
                                    <Input
                                        placeholder="Phone * (01XXX...)"
                                        className={`h-10 bg-background border-border rounded-xl text-xs font-semibold ${
                                            errors.customer_phone
                                                ? "border-red-500"
                                                : ""
                                        }`}
                                        value={data.customer_phone}
                                        onChange={(e) =>
                                            setData(
                                                "customer_phone",
                                                e.target.value,
                                            )
                                        }
                                        required
                                    />
                                </div>
                            ) : (
                                <div className="relative">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setCustomerDropdownOpen(
                                                !customerDropdownOpen,
                                            )
                                        }
                                        className={`w-full h-10 px-3 bg-background border rounded-xl text-left flex items-center justify-between text-xs font-semibold transition-colors ${
                                            errors.customer_id
                                                ? "border-red-500"
                                                : "border-border hover:border-foreground/40"
                                        }`}
                                    >
                                        <span className="truncate text-foreground">
                                            {selectedCustomer
                                                ? `${selectedCustomer.name}${selectedCustomer.phone ? ` (${selectedCustomer.phone})` : ""}`
                                                : "Choose customer by name or phone..."}
                                        </span>
                                        <Search className="h-3.5 w-3.5 text-muted-foreground shrink-0 ml-2" />
                                    </button>

                                    {customerDropdownOpen && (
                                        <div className="absolute left-0 right-0 top-full mt-1.5 bg-card border border-border rounded-xl shadow-xl z-40 overflow-hidden">
                                            <div className="p-2 border-b border-border bg-background/60">
                                                <Input
                                                    autoFocus
                                                    placeholder="Search customer name / phone..."
                                                    value={customerSearch}
                                                    onChange={(e) =>
                                                        setCustomerSearch(
                                                            e.target.value,
                                                        )
                                                    }
                                                    className="h-9 text-xs bg-card rounded-lg"
                                                />
                                            </div>
                                            <div className="max-h-52 overflow-y-auto divide-y divide-border/60">
                                                {filteredCustomers.length ===
                                                0 ? (
                                                    <div className="p-3 text-center text-xs text-muted-foreground">
                                                        No customer found
                                                    </div>
                                                ) : (
                                                    filteredCustomers.map(
                                                        (c) => (
                                                            <button
                                                                type="button"
                                                                key={c.id}
                                                                onClick={() => {
                                                                    setData(
                                                                        "customer_id",
                                                                        c.id.toString(),
                                                                    );
                                                                    setCustomerDropdownOpen(
                                                                        false,
                                                                    );
                                                                }}
                                                                className={`w-full text-left px-3 py-2.5 text-xs hover:bg-background flex items-center justify-between ${
                                                                    data.customer_id ===
                                                                    c.id.toString()
                                                                        ? "bg-primary/5 text-primary font-bold"
                                                                        : "text-foreground"
                                                                }`}
                                                            >
                                                                <span className="font-semibold truncate">
                                                                    {c.name}
                                                                </span>
                                                                {c.phone && (
                                                                    <span className="text-[11px] text-muted-foreground ml-2 shrink-0">
                                                                        {
                                                                            c.phone
                                                                        }
                                                                    </span>
                                                                )}
                                                            </button>
                                                        ),
                                                    )
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Cart Header */}
                        <div className="px-4 py-2.5 bg-background/70 border-b border-border flex items-center justify-between shrink-0">
                            <span className="text-[11px] font-extrabold uppercase tracking-wider text-foreground flex items-center gap-2">
                                <ShoppingCart className="h-3.5 w-3.5 text-primary" />
                                Current Bill ({totalItemsCount} items)
                            </span>
                            {cart.length > 0 && (
                                <button
                                    type="button"
                                    onClick={handleResetOrder}
                                    className="text-[11px] font-bold text-muted-foreground hover:text-primary transition-colors"
                                >
                                    Clear All
                                </button>
                            )}
                        </div>

                        {/* Cart Items List */}
                        <ScrollArea className="flex-1 bg-background/40">
                            {cart.length === 0 ? (
                                <div className="py-16 px-6 flex flex-col items-center justify-center text-center">
                                    <div className="w-14 h-14 rounded-2xl bg-card border border-border flex items-center justify-center mb-3">
                                        <ShoppingCart className="h-6 w-6 text-muted-foreground/40" />
                                    </div>
                                    <p className="font-bold text-sm text-foreground">
                                        No items in bill yet
                                    </p>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        Click any product or scan a barcode to
                                        add.
                                    </p>
                                </div>
                            ) : (
                                <div className="p-3 space-y-2">
                                    {cart.map((item) => (
                                        <div
                                            key={item.id}
                                            className="bg-card border border-border rounded-xl p-3 shadow-2xs"
                                        >
                                            <div className="flex items-start justify-between gap-2 mb-2">
                                                <div className="min-w-0 flex-1">
                                                    <h4 className="font-bold text-xs text-foreground leading-snug line-clamp-2">
                                                        {item.name}
                                                    </h4>
                                                    <div className="flex items-center gap-2 mt-0.5">
                                                        {item.variant_name && (
                                                            <span className="text-[10px] font-semibold text-primary">
                                                                {
                                                                    item.variant_name
                                                                }
                                                            </span>
                                                        )}
                                                        <span className="text-[10px] text-muted-foreground">
                                                            ৳
                                                            {item.price.toLocaleString()}{" "}
                                                            each
                                                        </span>
                                                    </div>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        removeFromCart(item.id)
                                                    }
                                                    className="p-1.5 text-muted-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-colors shrink-0"
                                                >
                                                    <Trash2 className="h-3.5 w-3.5" />
                                                </button>
                                            </div>

                                            <div className="flex items-center justify-between pt-2 border-t border-border/60">
                                                <div className="flex items-center bg-background border border-border rounded-lg p-0.5">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            updateQuantity(
                                                                item.id,
                                                                -1,
                                                            )
                                                        }
                                                        className="h-7 w-7 flex items-center justify-center rounded-md hover:bg-card text-foreground"
                                                    >
                                                        <Minus className="h-3 w-3" />
                                                    </button>
                                                    <input
                                                        type="number"
                                                        min={1}
                                                        max={item.max_stock}
                                                        value={item.quantity}
                                                        onChange={(e) =>
                                                            setExactQuantity(
                                                                item.id,
                                                                Number(
                                                                    e.target
                                                                        .value,
                                                                ),
                                                            )
                                                        }
                                                        className="w-10 text-center text-xs font-extrabold text-foreground bg-transparent focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            updateQuantity(
                                                                item.id,
                                                                1,
                                                            )
                                                        }
                                                        className="h-7 w-7 flex items-center justify-center rounded-md hover:bg-card text-foreground"
                                                    >
                                                        <Plus className="h-3 w-3" />
                                                    </button>
                                                </div>

                                                <span className="text-sm font-extrabold text-foreground">
                                                    ৳
                                                    {(
                                                        item.price *
                                                        item.quantity
                                                    ).toLocaleString()}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </ScrollArea>

                        {/* Register Calculation & Checkout Footer */}
                        <div className="bg-card border-t border-border p-4 space-y-3.5 shrink-0">
                            {/* Payment Method Pills */}
                            <div className="grid grid-cols-5 gap-1.5">
                                {PAYMENT_METHODS.map((pm) => {
                                    const Icon = pm.icon;
                                    const active =
                                        data.payment_method === pm.id;
                                    return (
                                        <button
                                            key={pm.id}
                                            type="button"
                                            onClick={() =>
                                                setData("payment_method", pm.id)
                                            }
                                            className={`py-2 px-1 rounded-xl border text-[10px] font-bold flex flex-col items-center gap-1 transition-all ${
                                                active
                                                    ? "bg-[#111315] text-white border-[#111315]"
                                                    : "bg-background text-muted-foreground border-border hover:border-foreground/30"
                                            }`}
                                        >
                                            <Icon className="h-3.5 w-3.5" />
                                            <span className="truncate w-full text-center">
                                                {pm.label}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Discount, Tax & Paid */}
                            <div className="grid grid-cols-3 gap-2.5">
                                <div>
                                    <div className="flex items-center justify-between mb-1">
                                        <label className="text-[10px] font-bold uppercase text-muted-foreground">
                                            Discount
                                        </label>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setData(
                                                    "discount_type",
                                                    data.discount_type ===
                                                        "percentage"
                                                        ? "fixed"
                                                        : "percentage",
                                                )
                                            }
                                            className="px-1.5 py-0.5 rounded bg-background border border-border text-[10px] font-extrabold text-primary"
                                        >
                                            {data.discount_type === "percentage"
                                                ? "%"
                                                : "৳"}
                                        </button>
                                    </div>
                                    <Input
                                        type="number"
                                        min={0}
                                        placeholder="0"
                                        className="h-9 bg-background border-border rounded-xl text-xs font-bold"
                                        value={data.discount || ""}
                                        onChange={(e) =>
                                            setData(
                                                "discount",
                                                Math.max(
                                                    0,
                                                    Number(e.target.value),
                                                ),
                                            )
                                        }
                                    />
                                </div>

                                <div>
                                    <label className="text-[10px] font-bold uppercase text-muted-foreground block mb-1">
                                        VAT / Tax (%)
                                    </label>
                                    <Input
                                        type="number"
                                        min={0}
                                        placeholder="0"
                                        className="h-9 bg-background border-border rounded-xl text-xs font-bold"
                                        value={data.tax_percentage || ""}
                                        onChange={(e) =>
                                            setData(
                                                "tax_percentage",
                                                Math.max(
                                                    0,
                                                    Number(e.target.value),
                                                ),
                                            )
                                        }
                                    />
                                </div>

                                <div>
                                    <label className="text-[10px] font-bold uppercase text-muted-foreground block mb-1">
                                        Cash Paid
                                    </label>
                                    <Input
                                        type="number"
                                        min={0}
                                        placeholder={total.toString()}
                                        className="h-9 bg-background border-border rounded-xl text-xs font-bold"
                                        value={data.paid_amount || ""}
                                        onChange={(e) =>
                                            setData(
                                                "paid_amount",
                                                Math.max(
                                                    0,
                                                    Number(e.target.value),
                                                ),
                                            )
                                        }
                                    />
                                </div>
                            </div>

                            {/* Quick Cash Tender Strip & Note toggle */}
                            <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setData("paid_amount", total)
                                        }
                                        className="px-2.5 py-1 rounded-lg bg-background border border-border text-[10px] font-bold text-foreground hover:border-primary shrink-0"
                                    >
                                        Exact
                                    </button>
                                    {[500, 1000, 2000, 5000].map((amt) => (
                                        <button
                                            key={amt}
                                            type="button"
                                            onClick={() =>
                                                setData("paid_amount", amt)
                                            }
                                            className="px-2 py-1 rounded-lg bg-background border border-border text-[10px] font-bold text-muted-foreground hover:text-foreground hover:border-foreground/30 shrink-0"
                                        >
                                            ৳{amt}
                                        </button>
                                    ))}
                                </div>

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowNoteField(!showNoteField)
                                    }
                                    className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider shrink-0 ${
                                        showNoteField || data.note
                                            ? "text-primary"
                                            : "text-muted-foreground hover:text-foreground"
                                    }`}
                                >
                                    <FileText className="h-3 w-3" />
                                    Note
                                </button>
                            </div>

                            {showNoteField && (
                                <Input
                                    placeholder="Order note / vehicle model / mechanic reference..."
                                    value={data.note}
                                    onChange={(e) =>
                                        setData("note", e.target.value)
                                    }
                                    className="h-9 bg-background border-border rounded-xl text-xs"
                                />
                            )}

                            {/* Totals Summary */}
                            <div className="bg-background rounded-xl border border-border p-3 space-y-1.5 text-xs">
                                <div className="flex justify-between text-muted-foreground">
                                    <span>Subtotal</span>
                                    <span className="font-semibold text-foreground">
                                        ৳{subtotal.toLocaleString()}
                                    </span>
                                </div>
                                {discountAmount > 0 && (
                                    <div className="flex justify-between text-primary">
                                        <span>Discount</span>
                                        <span className="font-semibold">
                                            -৳{discountAmount.toLocaleString()}
                                        </span>
                                    </div>
                                )}
                                {taxAmount > 0 && (
                                    <div className="flex justify-between text-muted-foreground">
                                        <span>Tax ({taxRate}%)</span>
                                        <span className="font-semibold text-foreground">
                                            +৳{taxAmount.toLocaleString()}
                                        </span>
                                    </div>
                                )}
                                <Separator />
                                <div className="flex items-center justify-between pt-0.5">
                                    <div>
                                        <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block">
                                            Payable Total
                                        </span>
                                        <span className="text-xl font-black text-foreground">
                                            ৳{total.toLocaleString()}
                                        </span>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block">
                                            Change Return
                                        </span>
                                        <span className="text-lg font-extrabold text-emerald-600">
                                            ৳{changeReturn.toLocaleString()}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="grid grid-cols-3 gap-2.5">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={handleResetOrder}
                                    disabled={cart.length === 0 && !data.note}
                                    className="col-span-1 h-11 rounded-xl border-border font-bold text-xs uppercase tracking-wider text-muted-foreground hover:text-primary hover:border-primary/40"
                                >
                                    <X className="h-4 w-4 mr-1" />
                                    Reset
                                </Button>
                                <Button
                                    type="button"
                                    onClick={handleCheckout}
                                    disabled={processing || cart.length === 0}
                                    className="col-span-2 h-11 bg-primary hover:bg-[#111315] text-white rounded-xl font-bold text-xs uppercase tracking-wider transition-colors shadow-sm"
                                >
                                    <CheckCircle2 className="h-4 w-4 mr-1.5" />
                                    {processing
                                        ? "Processing..."
                                        : `Complete Sale · ৳${total.toLocaleString()}`}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Variant Picker Dialog */}
                <Dialog
                    open={!!variantProduct}
                    onOpenChange={(open) => !open && setVariantProduct(null)}
                >
                    <DialogContent className="sm:max-w-[460px] rounded-2xl">
                        <DialogHeader>
                            <DialogTitle className="text-lg font-extrabold text-foreground">
                                Choose Variant
                            </DialogTitle>
                            <DialogDescription className="text-xs">
                                {variantProduct?.name}
                            </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-2 py-2 max-h-80 overflow-y-auto">
                            {variantProduct?.variants.map((variant) => {
                                const label =
                                    variant.attribute_values
                                        ?.map((av) => av.value)
                                        .join(" / ") ||
                                    variant.sku ||
                                    `Variant #${variant.id}`;
                                const out = Number(variant.stock) <= 0;
                                return (
                                    <button
                                        key={variant.id}
                                        type="button"
                                        disabled={out}
                                        onClick={() => {
                                            if (variantProduct) {
                                                addToCart(
                                                    variantProduct,
                                                    variant,
                                                );
                                                setVariantProduct(null);
                                            }
                                        }}
                                        className={`w-full text-left p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-colors ${
                                            out
                                                ? "opacity-50 cursor-not-allowed bg-muted"
                                                : "bg-background hover:border-primary hover:bg-primary/5"
                                        }`}
                                    >
                                        <div>
                                            <p className="font-bold text-sm text-foreground">
                                                {label}
                                            </p>
                                            <p className="text-xs text-muted-foreground mt-0.5">
                                                {out
                                                    ? "Out of stock"
                                                    : `${variant.stock} in stock`}
                                                {variant.sku
                                                    ? ` · SKU: ${variant.sku}`
                                                    : ""}
                                            </p>
                                        </div>
                                        <span className="font-extrabold text-sm text-primary shrink-0">
                                            ৳
                                            {Number(
                                                variant.price,
                                            ).toLocaleString()}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </DialogContent>
                </Dialog>

                {/* Sale Complete Receipt Modal */}
                <Dialog
                    open={!!lastReceipt}
                    onOpenChange={(open) => !open && setLastReceipt(null)}
                >
                    <DialogContent className="sm:max-w-[420px] rounded-2xl">
                        <DialogHeader>
                            <DialogTitle className="flex items-center gap-2 text-lg font-extrabold text-foreground">
                                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                                Sale Completed
                            </DialogTitle>
                            <DialogDescription className="text-xs">
                                {lastReceipt?.timestamp} · Customer:{" "}
                                {lastReceipt?.customerName}
                            </DialogDescription>
                        </DialogHeader>

                        {lastReceipt && (
                            <div className="space-y-4 py-2">
                                <div className="bg-background rounded-xl border border-border p-3.5 space-y-2 max-h-52 overflow-y-auto text-xs">
                                    {lastReceipt.items.map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex justify-between gap-2"
                                        >
                                            <span className="text-foreground font-medium">
                                                {item.quantity}× {item.name}
                                                {item.variant_name
                                                    ? ` (${item.variant_name})`
                                                    : ""}
                                            </span>
                                            <span className="font-bold text-foreground shrink-0">
                                                ৳
                                                {(
                                                    item.price * item.quantity
                                                ).toLocaleString()}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <div className="space-y-1.5 text-xs px-1">
                                    <div className="flex justify-between text-muted-foreground">
                                        <span>Total Payable</span>
                                        <span className="font-extrabold text-foreground text-sm">
                                            ৳
                                            {lastReceipt.total.toLocaleString()}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-muted-foreground">
                                        <span>Paid ({lastReceipt.paymentMethod})</span>
                                        <span className="font-semibold text-foreground">
                                            ৳
                                            {lastReceipt.paidAmount.toLocaleString()}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-emerald-600 font-bold">
                                        <span>Change Return</span>
                                        <span>
                                            ৳
                                            {lastReceipt.changeAmount.toLocaleString()}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        )}

                        <DialogFooter className="gap-2 sm:gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => window.print()}
                                className="flex-1 rounded-xl font-bold text-xs uppercase tracking-wider"
                            >
                                <Printer className="h-4 w-4 mr-1.5" />
                                Print
                            </Button>
                            <Button
                                type="button"
                                onClick={() => {
                                    setLastReceipt(null);
                                    searchInputRef.current?.focus();
                                }}
                                className="flex-1 bg-[#111315] hover:bg-primary text-white rounded-xl font-bold text-xs uppercase tracking-wider"
                            >
                                Next Sale
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
        </TooltipProvider>
    );
}
