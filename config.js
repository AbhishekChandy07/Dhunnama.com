// Supabase dashboard -> Project Settings -> API se URL aur anon key yahan paste karein.
// anon key public hoti hai (safe) - security database ke RLS rules se aati hai.
window.DHUNNAMA_CONFIG = {
  SUPABASE_URL: "https://fwqfsyjcjrgejcwvlqmj.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ3cWZzeWpjanJnZWpjd3ZscW1qIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgzNzU5NjMsImV4cCI6MjExMzk1MTk2M30.eiQ1nz8po92xFdB5NoXUNmfgKQnDbfoxuR7bGFHRRIo",

  // Google Sheet (customer records): apps-script.gs deploy karke Web app URL yahan daalein
  SHEET_WEBHOOK_URL: "https://script.google.com/macros/s/YOUR-SCRIPT-ID/exec",
  SHEET_TOKEN: "dhunnama-change-this-secret"   // apps-script.gs ke TOKEN se same rakhein
};
