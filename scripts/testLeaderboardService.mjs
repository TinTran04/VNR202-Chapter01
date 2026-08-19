import assert from 'node:assert/strict';
import {
  GOOGLE_SHEETS_API_URL,
  buildLeaderboardUrl,
  normalizeLeaderboardEntries,
} from '../src/services/leaderboard.ts';

assert.equal(
  GOOGLE_SHEETS_API_URL,
  'https://script.google.com/macros/s/AKfycbz3l58coPHUIIp734kFOqBPkWSZs4fDXWp2BGeOiowmhW_W_S-t3JDTT2XycKYNNCo2CQ/exec',
  'VNR should use the same Google Apps Script endpoint as the original project',
);

assert.equal(
  buildLeaderboardUrl('get'),
  `${GOOGLE_SHEETS_API_URL}?action=get`,
  'get URL should request leaderboard data',
);

assert.equal(
  buildLeaderboardUrl('add', 'Đội VNR 01', 12800),
  `${GOOGLE_SHEETS_API_URL}?action=add&name=%C4%90%E1%BB%99i%20VNR%2001&score=12800`,
  'add URL should encode Vietnamese player names and score',
);

assert.deepEqual(
  normalizeLeaderboardEntries([
    { name: 'B', score: '300', date: '2026-01-02' },
    { name: 'A', score: 700, date: '2026-01-01' },
    { name: '', score: 999, date: 'bad' },
  ]),
  [
    { name: 'A', score: 700, date: '2026-01-01' },
    { name: 'B', score: 300, date: '2026-01-02' },
  ],
  'entries should be sanitized and sorted by score',
);

console.log('Leaderboard Google Sheets service ok');
