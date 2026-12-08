

export function v_dff48a(v_9b6134): string {
  let v_8d4337 = v_9b6134;
  v_8d4337 = v_8d4337.replace(/\$\$([\s\S]*?)\$\$/g, (v_413567, v_db991d) => v_2213be(v_db991d));

  v_8d4337 = v_8d4337.replace(/\$([^$\n]*\\[^$\n]+)\$/g, (v_413567, v_db991d) => v_2213be(v_db991d));

  v_8d4337 = v_8d4337.replace(/\$([^$\s가-힣]+)\$/g, (v_413567, v_db991d) => v_2213be(v_db991d));
  v_8d4337 = v_8d4337.replace(/\\text\{([^{}]*)\}/g, '$1');
  v_8d4337 = v_8d4337.replace(/\\%/g, '%');
  v_8d4337 = v_8d4337.replace(/^#{1,6}\s+/gm, '');
  v_8d4337 = v_8d4337.replace(/\*\*([^*]+)\*\*/g, '$1');
  return v_8d4337;
}

export type HintySpan = { text: string; kind: 'plain' | 'emphasis' | 'caution' };

const v_274b3b = /주의|금기|경고|위험|금지/;

export function v_410d4d(v_9b6134): HintySpan[] {
  const v_468545 = [];
  const v_d95200 = /\*\*([\s\S]+?)\*\*/g;
  let v_506e86 = 0;
  let v_a63110;
  while ((v_a63110 = v_d95200.exec(v_9b6134))) {
    if (v_a63110.index > v_506e86) {
      const v_946ca6 = v_9b6134.slice(v_506e86, v_a63110.index).replace(/\*\*/g, '');
      if (v_946ca6) v_468545.push({ text: v_946ca6, kind: 'plain' });
    }
    const v_db991d = v_a63110[1];
    v_468545.push({ text: v_db991d, kind: v_274b3b.test(v_db991d) ? 'caution' : 'emphasis' });
    v_506e86 = v_a63110.index + v_a63110[0].length;
  }
  if (v_506e86 < v_9b6134.length) {
    const v_946ca6 = v_9b6134.slice(v_506e86).replace(/\*\*/g, '');
    if (v_946ca6) v_468545.push({ text: v_946ca6, kind: 'plain' });
  }
  return v_468545.length ? v_468545 : [{ text: v_9b6134.replace(/\*\*/g, ''), kind: 'plain' }];
}

function v_2213be(v_db991d): string {
  return v_db991d
    .replace(/\\boxed\{([^{}]*)\}/g, '$1')
    .replace(/\\text\{([^{}]*)\}/g, '$1')
    .replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2')
    .replace(/\\%/g, '%')
    .replace(/\\[a-zA-Z]+/g, '')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
