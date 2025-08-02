import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

type ThemeData = {
    theme: 'light' | 'dark';
};

const THEME_FILE = path.join(process.cwd(), 'src', 'data', 'theme.json');

export async function GET() {
    try {
        const data = await fs.readFile(THEME_FILE, 'utf-8');
        return NextResponse.json(JSON.parse(data));
    } catch {
        // Return default theme if file doesn't exist
        return NextResponse.json({ theme: 'light' });
    }
}

export async function POST(request: Request) {
    const { theme } = await request.json();

    try {
        await fs.writeFile(THEME_FILE, JSON.stringify({ theme }, null, 2));
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json(
            {success: false, error: 'Failed to save theme' },
            { status: 500 }
        );
    }
}