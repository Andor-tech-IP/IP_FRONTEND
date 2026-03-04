import { useState } from "react";

export function AccountActivation() {
    const [status, setStatus] = useState<"idle" | "sent">("idle");

    const handleActivation = async () => {
        setStatus("sent");
    };

    return (
        <div className="bg-background flex items-center justify-center h-[calc(100vh-140px)] px-6">
            <div className="bg-card border border-border rounded-2xl shadow-lg p-10 max-w-md w-full text-center space-y-6">

                {status === "idle" && (
                    <>
                        <h2 className="text-2xl font-bold text-accent-foreground">
                            Request Account Approval
                        </h2>

                        <p className="text-accent-foreground text-sm leading-relaxed">
                            To use <span className="font-semibold text-accent-foreground">InternHub</span>,
                            your account needs admin approval.
                            Click below to send an activation request.
                        </p>

                        <button
                            onClick={handleActivation}
                            className="w-full bg-accent-foreground text-background py-2.5 rounded-xl font-medium 
              hover:opacity-90 transition duration-200 cursor-pointer hover:bg-muted hover:text-accent-foreground"
                        >
                            Send Activation Request
                        </button>
                    </>
                )}

                {status === "sent" && (
                    <>
                        <div className="text-5xl">⏳</div>

                        <h2 className="text-2xl font-bold text-accent-foreground">
                            Request Sent!
                        </h2>

                        <p className="text-accent-foreground text-sm leading-relaxed">
                            Your activation request has been sent to the admin.
                            You will be notified once your account is approved.
                        </p>

                        <div className="rounded-lg p-3 text-xs bg-accent-foreground text-background">
                            Please check back later.
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
