"use client";
import { useState } from 'react';
import TextInput from '@/components/TextInput';
import JsonTreeView from '@/components/JsonTreeView';
import ValidationBadge from '@/components/ValidationBadge';
import { FileJson } from 'lucide-react';

export default function Home() {
    const [jsonData, setJsonData] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    const handleParse = async (text: string) => {
        setLoading(true);
        try {
            const res = await fetch("/api/parse", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text }),
            });
            const data = await res.json();
            
            if (res.ok) {
                setJsonData(data);
            } else {
                alert(data.error || "Failed to parse JSON.");
            }
        } catch (error) {
            console.error(error);
            alert("Error communicating with AI.");
        }
        setLoading(false);
    };

    return (
        <main className="min-h-screen bg-slate-100 py-10 px-4 md:px-8 font-sans h-screen flex flex-col overflow-hidden">
            
            <header className="flex justify-between items-center mb-6 shrink-0 max-w-7xl mx-auto w-full">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center text-white shadow-md">
                        <FileJson className="w-5 h-5" />
                    </div>
                    <div>
                        <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">JSON Schema Editor</h1>
                        <p className="text-slate-500 text-xs font-medium">Text-to-Config Pipeline</p>
                    </div>
                </div>
                
                {jsonData && <ValidationBadge data={jsonData} />}
            </header>

            <div className="flex-1 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0">
                
                {/* Left Panel: Text Input */}
                <div className="lg:col-span-4 h-full">
                    <TextInput onParse={handleParse} isLoading={loading} />
                </div>

                {/* Right Panel: JSON Editor */}
                <div className="lg:col-span-8 h-full">
                    <JsonTreeView data={jsonData} onChange={setJsonData} />
                </div>

            </div>
        </main>
    );
}
