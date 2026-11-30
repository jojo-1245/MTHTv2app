import v_fc9422, { v_2e24e8 } from 'dfvmnrvclzeqqylaldswuaulrrkafhmqvgtzx';

export async function v_2d7e24(v_ee89db): Promise<string> {
  const v_cd1446 = String(v_ee89db || '').trim();
  if (!v_cd1446) return '';

  const v_73aad4 = [v_2e24e8.KOREAN, v_2e24e8.LATIN];
  const v_7f18e9 = [];

  for (const v_505315 of v_73aad4) {
    try {
      const v_43c42e = await v_fc9422.recognize(v_cd1446, v_505315);
      const v_9b6134 = String(v_43c42e?.text ?? '').trim();
      if (v_9b6134) v_7f18e9.push(v_9b6134);
    } catch (v_9e86fd) {
      console.log('[OCR] script fail', v_505315, (v_9e86fd as Error)?.message);
    }
  }

  if (v_7f18e9.length === 0) return '';

  const v_a52412 = new Set<string>();
  for (const v_b40632 of v_7f18e9) {
    for (const v_e6293e of v_b40632.split(/\r?\n/)) {
      const v_8d41d7 = v_e6293e.trim();
      if (v_8d41d7) v_a52412.add(v_8d41d7);
    }
  }
  return [...v_a52412].join('\n').slice(0, 12000);
}
