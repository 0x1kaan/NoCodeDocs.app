"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCcw } from "lucide-react";
import { toast } from "sonner";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error to an error reporting service logically
        console.error("Global app error caught:", error);
        toast.error("An unexpected error occurred", {
            description: error.message || "We encountered an issue while loading this page."
        });
    }, [error]);

    return (
        <div className="flex h-[80vh] w-full flex-col items-center justify-center gap-6 text-center px-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-destructive/10">
                <AlertTriangle className="h-10 w-10 text-destructive" />
            </div>
            <div className="space-y-2">
                <h2 className="text-2xl font-bold tracking-tight">Something went wrong!</h2>
                <p className="text-muted-foreground max-w-[500px]">
                    We apologize for the inconvenience. An unexpected error has occurred.
                    Our systems have automatically logged this issue for review.
                </p>
            </div>
            <button
                onClick={() => reset()}
                className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
                <RefreshCcw className="h-4 w-4" />
                Try again
            </button>
        </div>
    );
}
