import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { supabase } from '@/lib/supabase'; 

export async function middleware(request: NextRequest) {
  const startTime = performance.now();
  
  // 1. Let the request finish first
  const response = NextResponse.next();
  
  const endTime = performance.now();
  const duration = endTime - startTime;

  // 2. Filter out internal Next.js noise (icons, static files)
  const isApiOrPage = !request.nextUrl.pathname.includes('_next') && 
                      !request.nextUrl.pathname.includes('.');

  if (isApiOrPage) {
    console.log(`Attempting to log: ${request.nextUrl.pathname}`);

    // 3. AWAIT the insertion so the process doesn't kill the connection too early
    const { error } = await supabase
      .from('carbon_logs')
      .insert([
        {
          endpoint: request.nextUrl.pathname,
          execution_time_ms: duration,
          status_code: response.status,
          region: 'us-east-1',
        }
      ]);

    if (error) {
      console.error('Supabase Error details:', error);
    } else {
      console.log('Successfully logged to Supabase!');
    }
  }

  return response;
}