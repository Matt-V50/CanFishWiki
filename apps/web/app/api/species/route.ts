import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json([
    { slug: 'walleye', name: 'Walleye', season_peak: '春秋', habitat: '深水岩礁/水草边缘' },
    { slug: 'northern-pike', name: 'Northern Pike', season_peak: '春季', habitat: '浅水水草区' },
    { slug: 'largemouth-bass', name: 'Largemouth Bass', season_peak: '夏季', habitat: '暖浅水沉木区' }
  ]);
}
