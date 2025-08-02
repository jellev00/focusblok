import { NextResponse } from 'next/server';
import path from 'path';
import fs from 'fs/promises';

type StudyData = {
  date: string;
  hours: number;
  sessions: number;
};

export async function POST(request: Request) {
  console.log('Save request ontvangen (JSON versie)');
  try {
    const newData: StudyData = await request.json();
    console.log('Ontvangen data:', newData);

    const DATA_DIR = path.join(process.cwd(), 'src', 'data');
    const FILE_PATH = path.join(DATA_DIR, 'studyData.json');
    console.log('JSON bestandspad:', FILE_PATH);

    await fs.mkdir(DATA_DIR, { recursive: true });
    console.log('Directory geverifieerd');

    let allData: StudyData[] = [];
    try {
      const fileContents = await fs.readFile(FILE_PATH, 'utf-8');
      allData = JSON.parse(fileContents);
      console.log('Bestaande data geladen:', allData.length, 'items');
    } catch (error) {
      console.log('Nieuw JSON bestand aangemaakt');
    }

    allData.push(newData);
    console.log('Data toegevoegd, totaal:', allData.length, 'items');

    await fs.writeFile(FILE_PATH, JSON.stringify(allData, null, 2));
    console.log('JSON bestand succesvol opgeslagen');

    return NextResponse.json({ 
      success: true,
      totalRecords: allData.length
    });
  } catch (error) {
    console.error('Fout in save endpoint:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error',
        stack: process.env.NODE_ENV === 'development' 
          ? (error instanceof Error ? error.stack : undefined) 
          : undefined
      },
      { status: 500 }
    );
  }
}