import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'mock',
});

export async function POST(req: Request) {
    try {
        const { text } = await req.json();

        if (!text) {
            return NextResponse.json({ error: 'Input text is required.' }, { status: 400 });
        }

        if (process.env.OPENAI_API_KEY === 'mock' || !process.env.OPENAI_API_KEY) {
            return NextResponse.json({
                server: {
                    cores: 4,
                    memory_gb: 16,
                    networking: {
                        ssh_enabled: true,
                        port: 2222
                    },
                    tags: ["mock", "development"]
                }
            });
        }

        const systemPrompt = \`You are an expert systems engineer.
        The user will provide an unstructured description of a configuration.
        You must parse it and output a strictly valid, deeply nested JSON object representing that configuration.
        Do NOT wrap the output in markdown code blocks. Output ONLY raw JSON.\`;

        const response = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo-1106',
            response_format: { type: "json_object" },
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: text }
            ],
            temperature: 0.1,
        });

        let content = response.choices[0].message.content || '{}';
        
        // Safety: If AI still hallucinates markdown blocks, strip them
        if (content.startsWith('\`\`\`')) {
            content = content.replace(/\`\`\`json/g, '').replace(/\`\`\`/g, '');
        }

        const parsed = JSON.parse(content);
        return NextResponse.json(parsed);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
