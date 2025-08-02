import { NextResponse } from 'next/server';
import path from 'path';
import fs from 'fs/promises';

export async function GET() {
  console.log('GET /api/get-study-data called');
  
  try {
    const DATA_DIR = path.join(process.cwd(), 'src', 'data');
    const FILE_PATH = path.join(DATA_DIR, 'studyData.json');
    
    console.log('Checking if file exists:', FILE_PATH);
    
    try {
      await fs.access(FILE_PATH);
      console.log('File exists, reading...');
      const fileContents = await fs.readFile(FILE_PATH, 'utf-8');
      const data = JSON.parse(fileContents);
      
      console.log('Data retrieved:', data);
      return NextResponse.json(data);
    } catch (error) {
      console.log('File does not exist or is empty, returning empty array');
      return NextResponse.json([]);
    }
  } catch (error) {
    console.error('SERVER ERROR:', error);
    return NextResponse.json(
      { error: 'Internal Server Error', details: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}