export const GOOGLE_SHEETS_API_URL = 'https://script.google.com/macros/s/AKfycbz3l58coPHUIIp734kFOqBPkWSZs4fDXWp2BGeOiowmhW_W_S-t3JDTT2XycKYNNCo2CQ/exec';

export interface LeaderboardEntry {
  name: string;
  score: number;
  date: string;
}

type RawLeaderboardEntry = {
  name?: unknown;
  score?: unknown;
  date?: unknown;
};

export function buildLeaderboardUrl(action: 'get'): string;
export function buildLeaderboardUrl(action: 'add', name: string, score: number): string;
export function buildLeaderboardUrl(action: 'get' | 'add', name?: string, score?: number) {
  if (action === 'get') {
    return `${GOOGLE_SHEETS_API_URL}?action=get`;
  }

  return `${GOOGLE_SHEETS_API_URL}?action=add&name=${encodeURIComponent(name || '')}&score=${score || 0}`;
}

export function normalizeLeaderboardEntries(entries: RawLeaderboardEntry[]): LeaderboardEntry[] {
  return entries
    .map((entry) => ({
      name: typeof entry.name === 'string' ? entry.name.trim() : '',
      score: Number(entry.score),
      date: typeof entry.date === 'string' ? entry.date : '',
    }))
    .filter((entry) => entry.name && Number.isFinite(entry.score))
    .sort((a, b) => b.score - a.score)
    .slice(0, 20);
}

export async function fetchLeaderboard(): Promise<LeaderboardEntry[]> {
  try {
    const response = await fetch(buildLeaderboardUrl('get'));
    if (!response.ok) throw new Error(`Google Sheets response ${response.status}`);

    const data = await response.json();
    return normalizeLeaderboardEntries(Array.isArray(data) ? data : []);
  } catch (error) {
    console.error('Không đọc được bảng điểm Google Sheets:', error);
    return [];
  }
}

export async function submitScore(name: string, score: number): Promise<boolean> {
  if (!name || !Number.isFinite(score)) return false;

  try {
    const response = await fetch(buildLeaderboardUrl('add', name, score), {
      method: 'GET',
    });
    return response.ok;
  } catch (error) {
    console.error('Không gửi được điểm lên Google Sheets:', error);
    return false;
  }
}
