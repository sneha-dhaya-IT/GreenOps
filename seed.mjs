import { createClient } from '@supabase/supabase-js';

// Copy these from your .env.local
const supabaseUrl = 'https://gyuoabwajdiivqmozaoq.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd5dW9hYndhamRpaXZxbW96YW9xIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjcwODQ1MzAsImV4cCI6MjA4MjY2MDUzMH0.K4wgVy-cos9-3FSCSCOT7eFQlW9jMF7B-4iCKp1B0nI';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function generateData() {
  console.log("🚀 Starting data generation...");
  const endpoints = ['/', '/api/predict', '/dashboard', '/about', '/projects'];
  const logs = [];

  for (let i = 0; i < 50; i++) {
    // Generate a timestamp for the last 24 hours
    const date = new Date();
    date.setHours(date.getHours() - Math.floor(Math.random() * 24));

    logs.push({
      endpoint: endpoints[Math.floor(Math.random() * endpoints.length)],
      execution_time_ms: Math.random() * (150 - 10) + 10, // Random time between 10ms and 150ms
      status_code: 200,
      region: 'us-east-1',
      created_at: date.toISOString()
    });
  }

  const { error } = await supabase.from('carbon_logs').insert(logs);

  if (error) console.error("❌ Error:", error);
  else console.log("✅ Successfully added 50 rows of training data!");
}

generateData();