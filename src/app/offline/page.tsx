export default function OfflinePage() {
    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center gap-6 p-8">
            <div className="text-6xl">📡</div>
            <h1 className="text-3xl font-bold tracking-tight">You&#39;re offline</h1>
            <p className="text-muted-foreground text-center max-w-sm">
                It looks like you lost your internet connection. Don&#39;t worry — your local edits are saved. Reconnect to sync your work.
            </p>
            <button
                onClick={() => window.location.reload()}
                className="px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl transition-all"
            >
                Try Again
            </button>
        </div>
    )
}
