"use client";
import React, { useEffect, useState } from 'react';
import Ajv from 'ajv';
import { ShieldCheck, ShieldAlert } from 'lucide-react';

const ajv = new Ajv();

// Mock Schema - In a real app, you might let the user upload this.
// For this demo, we assume the AI is generating a server config.
const schema = {
    type: "object",
    properties: {
        server: {
            type: "object",
            properties: {
                cores: { type: "number", minimum: 1 },
                memory_gb: { type: "number", minimum: 1 }
            },
            required: ["cores", "memory_gb"]
        }
    },
    required: ["server"]
};

const validate = ajv.compile(schema);

interface ValidationBadgeProps {
    data: any;
}

export default function ValidationBadge({ data }: ValidationBadgeProps) {
    const [isValid, setIsValid] = useState<boolean | null>(null);
    const [errors, setErrors] = useState<any[]>([]);

    useEffect(() => {
        if (!data) {
            setIsValid(null);
            setErrors([]);
            return;
        }

        const valid = validate(data);
        setIsValid(valid);
        setErrors(validate.errors || []);
    }, [data]);

    if (!data) return null;

    if (isValid) {
        return (
            <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 text-emerald-600 rounded-md text-xs font-bold uppercase tracking-wider border border-emerald-500/20">
                <ShieldCheck className="w-4 h-4" />
                Schema Valid
            </div>
        );
    }

    return (
        <div className="flex items-center gap-2 px-3 py-1.5 bg-rose-500/10 text-rose-600 rounded-md text-xs font-bold border border-rose-500/20 group relative cursor-help">
            <ShieldAlert className="w-4 h-4" />
            Schema Invalid
            
            {/* Tooltip for errors */}
            <div className="absolute top-full left-0 mt-2 w-64 bg-slate-900 text-white p-3 rounded-lg shadow-xl text-xs opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                <p className="font-bold mb-1 text-rose-400">Validation Errors:</p>
                <ul className="list-disc pl-4 space-y-1">
                    {errors.map((err, i) => (
                        <li key={i}>{err.instancePath || 'root'} {err.message}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
