"use client";
import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Braces, Download, Copy, CheckCircle2 } from 'lucide-react';

// react-json-view doesn't support SSR well, so we load it dynamically
const ReactJson = dynamic(() => import('react-json-view'), { ssr: false });

interface JsonTreeViewProps {
    data: any;
    onChange: (newData: any) => void;
}

export default function JsonTreeView({ data, onChange }: JsonTreeViewProps) {
    const [copied, setCopied] = useState(false);

    if (!data) {
        return (
            <div className="w-full h-full flex flex-col items-center justify-center bg-slate-900 rounded-xl border border-slate-800 text-slate-500">
                <Braces className="w-12 h-12 mb-4 opacity-20" />
                <p>Your JSON output will appear here.</p>
            </div>
        );
    }

    const handleCopy = () => {
        navigator.clipboard.writeText(JSON.stringify(data, null, 2));
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleDownload = () => {
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'config.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <div className="w-full h-full flex flex-col bg-[#1e1e1e] rounded-xl border border-slate-800 overflow-hidden shadow-xl">
            <div className="p-3 bg-[#2d2d2d] flex justify-between items-center border-b border-slate-700">
                <div className="flex items-center gap-2">
                    <Braces className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-mono text-slate-300 font-bold tracking-wider">config.json</span>
                </div>
                <div className="flex gap-2">
                    <button onClick={handleCopy} className="p-1.5 hover:bg-slate-700 rounded text-slate-400 hover:text-white transition-colors" title="Copy JSON">
                        {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                    <button onClick={handleDownload} className="p-1.5 hover:bg-slate-700 rounded text-slate-400 hover:text-white transition-colors" title="Download JSON">
                        <Download className="w-4 h-4" />
                    </button>
                </div>
            </div>
            
            <div className="flex-1 p-4 overflow-y-auto custom-scrollbar">
                <ReactJson 
                    src={data} 
                    theme="twilight"
                    displayDataTypes={false}
                    displayObjectSize={true}
                    enableClipboard={false}
                    name={null}
                    onEdit={(edit) => onChange(edit.updated_src)}
                    onAdd={(add) => onChange(add.updated_src)}
                    onDelete={(del) => onChange(del.updated_src)}
                    style={{ backgroundColor: 'transparent', fontSize: '13px', fontFamily: 'monospace' }}
                />
            </div>
        </div>
    );
}
