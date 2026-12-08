import ReactDOMServer from "react-dom/server";
import { createInertiaApp } from "@inertiajs/react";
import createServer from "@inertiajs/react/server";
import { resolvePageComponent } from "laravel-vite-plugin/inertia-helpers";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { route as ziggyRoute } from "ziggy-js";

const appName = "CarMart";

createServer((page) => {
    const ziggyConfig = (page.props as any)?.ziggy;
    if (ziggyConfig) {
        (globalThis as any).route = (
            name?: any,
            params?: any,
            absolute?: any,
        ) =>
            ziggyRoute(name, params, absolute, {
                ...ziggyConfig,
                location: new URL(ziggyConfig.location),
            });
    }

    const queryClient = new QueryClient();

    return createInertiaApp({
        page,
        render: ReactDOMServer.renderToString,
        title: (title) => {
            if (!title) return appName;
            return title.toLowerCase().includes("carmart")
                ? title
                : `${title} | ${appName}`;
        },
        resolve: (name) =>
            resolvePageComponent(
                `./Pages/${name}.tsx`,
                import.meta.glob("./Pages/**/*.tsx"),
            ),
        setup: ({ App, props }) => (
            <QueryClientProvider client={queryClient}>
                <TooltipProvider>
                    <App {...props} />
                </TooltipProvider>
            </QueryClientProvider>
        ),
    });
});
