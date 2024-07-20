"use client";
import React, { useState } from 'react';
import { AlignLeft, Loader2, Wand2 } from 'lucide-react';

interface TextInputProps {
    onParse: (text: string) => void;
    isLoading: boolean;
}

export default function TextInput({ onParse, isLoading }: TextInputProps) {
    const [text, setText] = useState("");

    const handleParse = () => {
        if (text.trim()) {
            onParse(text);
        }
    };

    return (
        <div className="w-full h-full flex flex-col bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center gap-2">
                <AlignLeft className="w-4 h-4 text-slate-500" />
                <h2 className="font-bold text-slate-700 text-sm">Natural Language Input</h2>
            </div>
            
            <textarea
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder="e.g. I need a config for a server with 4 cores, 16GB RAM, and SSH enabled on port 2222. Add tags for 'production' and 'web'."
                className="flex-1 w-full p-6 bg-white resize-none focus:outline-none text-slate-700 leading-relaxed custom-scrollbar text-sm"
            />
            
            <div className="p-4 bg-slate-50 border-t border-slate-100">
                <button
                    onClick={handleParse}
                    disabled={isLoading || !text.trim()}
                    className="w-full py-2.5 bg-indigo-600 text-white font-semibold rounded-lg flex items-center justify-center gap-2 hover:bg-indigo-700 transition-colors disabled:opacity-50"
                >
                    {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Wand2 className="w-4 h-4" />}
                    {isLoading ? 'Parsing into JSON...' : 'Generate JSON Config'}
                </button>
            </div>
        </div>
    );
}
