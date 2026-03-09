import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { supabase } from '@/lib/supabase';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST() {
  try {
    // 1. Calculate Carbon for the last 24 hours
    const { data: logs } = await supabase
      .from('carbon_logs')
      .select('execution_time_ms');

    const totalMs = logs?.reduce((acc, log) => acc + log.execution_time_ms, 0) || 0;
    const totalCarbon = totalMs * 0.0001; // Simplified conversion

    // 2. Define Threshold (Low for testing purposes)
    const THRESHOLD = 0.01; // Set this low so we can trigger the email easily!

    if (totalCarbon > THRESHOLD) {
      // 3. Send Email via Resend
      const { data, error } = await resend.emails.send({
        from: 'GreenOps <onboarding@resend.dev>', // Use this default sender for free tier
        to: ['your-email@example.com'], // REPLACE THIS WITH YOUR ACTUAL EMAIL
        subject: '🚨 CRITICAL: Carbon Quota Exceeded',
        html: `
          <h1>Carbon Alert System</h1>
          <p>Your application has exceeded the daily carbon threshold.</p>
          <ul>
            <li><strong>Current Usage:</strong> ${totalCarbon.toFixed(4)} gCO2</li>
            <li><strong>Threshold:</strong> ${THRESHOLD} gCO2</li>
            <li><strong>Status:</strong> <span style="color:red">NON-COMPLIANT</span></li>
          </ul>
          <p>Please optimize your database queries immediately.</p>
        `,
      });

      if (error) throw error;

      return NextResponse.json({ status: 'Alert Sent', emailId: data?.id });
    }

    return NextResponse.json({ status: 'Within Limits', current: totalCarbon });

  } catch (error) {
    return NextResponse.json({ error: 'Failed to send alert' }, { status: 500 });
  }
}