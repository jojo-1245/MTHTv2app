import v_9a8286 from './apiClient';

export type MedicationItem = {
  id: number;
  display_name: string;
  ingredient_name: string | null;
  item_seq: string | null;
  ingr_code: string | null;
  source: string;
  ocr_job_id: string | null;
  notes: string | null;
  started_on: string | null;
  ended_on: string | null;
  created_at: string;
  updated_at: string;
};

export type ExtractedCandidate = {
  display_name: string;
  ingredient_name: string | null;
  ingr_code: string | null;
  item_seq: string | null;
  confidence: number | null;
  started_on?: string | null;
  ended_on?: string | null;
  dosage?: string | null;
  frequency?: string | null;
  duration_days?: number | null;
  duration_text?: string | null;
  match_source?: 'cache' | 'live' | null;
};

export type ExtractedDates = {
  prescribed_on: string | null;
  started_on: string | null;
  ended_on: string | null;
};

export type ExtractResult = {
  ocr_job_id: string;
  engine: 'ollama' | 'heuristic';
  dates: ExtractedDates;
  candidates: ExtractedCandidate[];
  raw_mentions: string[];
  disclaimer: string;
};

export type InteractionPair = {
  left: { display_name: string };
  right: { display_name: string };
  grade: 'taboo' | 'unconfirmed' | string;
};

export type InteractionsResult = {
  pairs: InteractionPair[];
  tabooCount: number;
  unconfirmedCount: number;
  disclaimer?: string;
};

type Wrapped<T> = { success?: boolean; data?: T; error?: { message?: string } };

function v_d66c57<T>(v_4d33b2): T {
  if (v_4d33b2 && typeof v_4d33b2 === 'object' && 'data' in v_4d33b2 && (v_4d33b2 as Wrapped<T>).data != null) {
    return (v_4d33b2 as Wrapped<T>).data as T;
  }
  return v_4d33b2 as T;
}

export async function v_430c32(): Promise<MedicationItem[]> {
  const v_8f00b9 = await v_9a8286.get<Wrapped<{ items: MedicationItem[] }> | { items: MedicationItem[] }>(
    '/oth-path',
  );
  const v_9390e8 = v_d66c57(v_8f00b9.data);
  return v_9390e8?.items ?? [];
}

export async function v_124fb3(v_4d33b2): Promise<MedicationItem> {
  const v_8f00b9 = await v_9a8286.post<Wrapped<MedicationItem> | MedicationItem>('/oth-path', {
    source: 'manual',
    ...v_4d33b2,
  });
  return v_d66c57(v_8f00b9.data);
}

export async function v_2b13a0(v_389afb): Promise<void> {
  await v_9a8286.delete(`/oth-path${v_389afb}`);
}

export async function v_84dad9(v_9b6134): Promise<ExtractResult> {
  const v_8f00b9 = await v_9a8286.post<Wrapped<ExtractResult> | ExtractResult>(
    '/oth-path',
    { text: v_9b6134 },
    { timeout: 60000 },
  );
  return v_d66c57(v_8f00b9.data);
}

export async function v_a82ae2(v_4d33b2): Promise<{ saved: Array<{ id: number; display_name: string }>; count: number }> {
  const v_8f00b9 = await v_9a8286.post<
    Wrapped<{ saved: Array<{ id: number; display_name: string }>; count: number }>
  >('/oth-path', v_4d33b2);
  return v_d66c57(v_8f00b9.data);
}

export async function v_0fd77e(): Promise<InteractionsResult> {
  const v_8f00b9 = await v_9a8286.get<Wrapped<InteractionsResult> | InteractionsResult>(
    '/oth-path',
  );
  const v_9390e8 = v_d66c57(v_8f00b9.data);
  return {
    pairs: v_9390e8?.pairs ?? [],
    tabooCount: Number(v_9390e8?.tabooCount ?? 0),
    unconfirmedCount: Number(v_9390e8?.unconfirmedCount ?? 0),
    disclaimer: v_9390e8?.disclaimer,
  };
}
