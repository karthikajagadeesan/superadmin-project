"use client"

import React, { useState } from 'react'
import { Check, Copy, Terminal } from 'lucide-react'
import { Button } from "@/components/ui/button"

export default function ScriptCopyBlock() {
    const [copied, setCopied] = useState(false)
    const script = `<!-- S22 Video Player — Paste this into your WordPress page/post -->
<div id="s22-plugin-root" data-key="YOUR_LICENSE_KEY"></div>
<script src="${process.env.NEXT_PUBLIC_APP_URL || 'https://your-app.vercel.app'}/api/plugin/embed" async defer></script>`

    const copyToClipboard = () => {
        navigator.clipboard.writeText(script)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/50 to-purple-500/50 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
            <div className="relative flex flex-col rounded-xl border border-border bg-card overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-muted/30">
                    <div className="flex items-center gap-2">
                        <Terminal className="h-4 w-4 text-primary" />
                        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">WordPress Embed Snippet</span>
                    </div>
                    <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-8 gap-1.5 px-3 text-xs font-medium hover:bg-muted/50" 
                        onClick={copyToClipboard}
                    >
                        {copied ? <Check className="h-3.5 w-3.5 text-green-500" /> : <Copy className="h-3.5 w-3.5" />}
                        {copied ? 'Copied' : 'Copy Snippet'}
                    </Button>
                </div>
                <div className="p-4 bg-muted/10">
                    <pre className="font-mono text-xs leading-relaxed overflow-x-auto text-foreground whitespace-pre-wrap">
                        {script}
                    </pre>
                </div>
            </div>
        </div>
    )
}
