import { useEffect } from 'react';
import { usePage } from '@inertiajs/react';
import { useToast } from '@/hooks/use-toast';
import { trackEcommerceEvent } from '@/lib/analytics';

export function FlashHandler() {
    const { props } = usePage();
    const { toast } = useToast();
    const flash = props.flash as any;

    useEffect(() => {
        if (flash?.success) {
            toast({
                title: "Success",
                description: flash.success,
            });
        }
        
        if (flash?.error) {
            toast({
                title: "Error",
                description: flash.error,
                variant: "destructive",
            });
        }

        if (flash?.message) {
            toast({
                title: "Information",
                description: flash.message,
            });
        }

        if (flash?.ga4_purchase) {
            trackEcommerceEvent('purchase', flash.ga4_purchase);
        }
    }, [flash]);

    return null;
}
