/* Virtual Office settings. Upload this file ONCE next to index.html.
   When a new index.html is released, replace only index.html and keep this file,
   so your keys and names are never lost. */
window.VO_CONFIG = {

  // 1) A unique name for YOUR office (letters and numbers). Everyone on the team must use the same one.
  APP_ID: 'my-company-office-BUILT-4821',

  // 2) One name per desk, in order: top row left to right, then the bottom row (8 desks).
  EMPLOYEES: ['Ahmed Hassan', 'Sara Ali', 'Karim Mostafa', 'Mona Adel', 'Youssef Samir', 'Huda Nabil', 'Omar Khaled', 'Nour Ibrahim'],

  // 3) Reliable connection (Supabase > Project Settings > API). Use the PUBLIC anon / publishable key only.
  SUPABASE_URL: 'https://wqsyusxyjcnjphezubtz.supabase.co',   // e.g. 'https://abcdxyz.supabase.co'
  SUPABASE_KEY: 'sb_publishable_jrQGG33Wkc_DgC7kGBX5xg_uAHk_UMY
',   // the anon public / publishable key

  // 4) Voice and video across strict networks (Metered TURN link, with YOUR api key at the end).
  TURN_API_URL: 'https://built.metered.live/api/v1/turn/credentials?apiKey=27fa5a85e7db944da50c8719b9823526345d
',   // e.g. 'https://built.metered.live/api/v1/turn/credentials?apiKey=YOUR_API_KEY'

  // 5) Optional: save shared files to Google Drive (Apps Script web app URL).
  DRIVE_URL: 'https://script.google.com/macros/s/AKfycbzq_SUb1pX_twAXl6jPll7JckqQ9VTtd02JJkr0cvhEJcj-B1UNvCASRqM5jdu5_NhUFQ/exec
'
};
