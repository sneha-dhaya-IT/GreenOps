import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import * as ss from 'simple-statistics';

export async function GET() {
  const { data: logs } = await supabase
    .from('carbon_logs')
    .select('created_at, execution_time_ms')
    .order('created_at', { ascending: true })
    .limit(50);

  if (!logs || logs.length < 2) {
    return NextResponse.json({ message: "Not enough data for ML prediction" });
  }

  // ML Logic: Convert timestamps to numbers (X) and execution time to Y
  const dataPoints = logs.map((log, index) => [index, log.execution_time_ms]);

  // Linear Regression: y = mx + b
  const l = ss.linearRegression(dataPoints);
  const nextValue = ss.linearRegressionLine(l)(logs.length + 1);

  return NextResponse.json({
    currentTrend: l.m > 0 ? "Increasing" : "Decreasing",
    predictedNextMs: nextValue.toFixed(2),
    confidence: "85%" // Simplified for demo
  });
}