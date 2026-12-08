declare global {
    interface Window {
        dataLayer?: Record<string, any>[];
        gtag?: (...args: any[]) => void;
    }
}

export interface Ga4Item {
    item_id: string | number;
    item_name: string;
    price?: number;
    quantity?: number;
    item_brand?: string;
    item_category?: string;
}

export function trackEcommerceEvent(
    eventName:
        | "view_item_list"
        | "select_item"
        | "view_item"
        | "add_to_cart"
        | "begin_checkout"
        | "purchase",
    payload: Record<string, any>,
): void {
    if (typeof window === "undefined") {
        return;
    }

    const eventPayload = {
        currency: "BDT",
        ...payload,
    };

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ ecommerce: null });
    window.dataLayer.push({
        event: eventName,
        ecommerce: eventPayload,
    });

    if (typeof window.gtag === "function") {
        window.gtag("event", eventName, eventPayload);
    }
}

export function toGa4Item(product: any, quantity: number = 1): Ga4Item {
    return {
        item_id: product.sku || product.id,
        item_name: product.name,
        price: Number(product.price ?? product.base_price ?? 0) || 0,
        quantity,
        item_brand: product.brand?.name,
        item_category: product.category?.name,
    };
}
