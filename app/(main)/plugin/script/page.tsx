import React from 'react'
import ScriptCopyBlock from "@/components/plugin/ScriptCopyBlock"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"

export default function ScriptPage() {
    return (
        <div className="flex-1 space-y-6 p-8 pt-6">
            <div className="flex flex-col space-y-2">
                <h2 className="text-3xl font-bold tracking-tight text-foreground">Copy Embed Script</h2>
                <p className="text-muted-foreground">Copy this script and paste it into your WordPress site to embed the eCommerce UI.</p>
            </div>

            <ScriptCopyBlock />

            <div className="space-y-4">
                <h3 className="text-xl font-semibold">Usage Instructions</h3>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>Log in to your WordPress Admin dashboard.</li>
                    <li>Navigate to the page or post where you want the store to appear.</li>
                    <li>Add a "Custom HTML" block or switch to "Text" mode.</li>
                    <li>Paste the copied script into the editor.</li>
                    <li>Save and publish your page.</li>
                </ul>
            </div>

            <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Security Warning</AlertTitle>
                <AlertDescription>
                    Do not share this script publicly — it contains your embed endpoint. Unauthorized use could lead to license misuse.
                </AlertDescription>
            </Alert>
        </div>
    )
}
