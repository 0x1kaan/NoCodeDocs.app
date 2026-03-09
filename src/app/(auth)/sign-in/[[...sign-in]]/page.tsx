import { SignIn } from "@clerk/nextjs";

export default function Page() {
    return (
        <SignIn
            routing="path"
            path="/sign-in"
            signUpUrl="/sign-up"
            fallbackRedirectUrl="/dashboard"
            appearance={{
                elements: {
                    rootBox: "w-full",
                    card: "bg-transparent shadow-none w-full",
                    headerTitle: "text-2xl font-bold tracking-tight text-foreground",
                    headerSubtitle: "text-muted-foreground",
                    socialButtonsBlockButton: "border-white/10 hover:bg-white/5 transition-colors text-foreground",
                    dividerLine: "bg-white/10",
                    dividerText: "text-muted-foreground",
                    formFieldLabel: "text-foreground font-medium",
                    formFieldInput: "bg-background border-border focus:ring-primary focus:border-primary text-foreground w-full transition-all",
                    formButtonPrimary: "bg-foreground text-background hover:bg-foreground/90 font-bold transition-all shadow-md",
                    footerActionText: "text-muted-foreground",
                    footerActionLink: "text-primary hover:text-primary/90 font-medium",
                }
            }}
        />
    );
}
