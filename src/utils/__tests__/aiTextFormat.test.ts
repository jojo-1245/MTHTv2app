import { v_410d4d, v_dff48a } from '../aiTextFormat';

describe('stripLatexMarkup', () => {
  it('인라인 수식 델리미터를 벗기고 이스케이프한 퍼센트를 복원한다', () => {
    expect(v_dff48a('공복혈당 위험도는 $3\\%$로 주의가 필요합니다.')).toBe(
      '공복혈당 위험도는 3%로 주의가 필요합니다.',
    );
  });

  it('델리미터 없이 이스케이프된 퍼센트도 복원한다', () => {
    expect(v_dff48a('심혈관 위험도 5\\% 수준입니다.')).toBe('심혈관 위험도 5% 수준입니다.');
  });

  it('백슬래시 없는 수식도 델리미터를 벗긴다 (실측: 건강지수·혈압)', () => {
    expect(v_dff48a('건강 지수인 $7/10$과 건강 수준이 좋음으로 측정되었습니다.')).toBe(
      '건강 지수인 7/10과 건강 수준이 좋음으로 측정되었습니다.',
    );
    expect(v_dff48a('혈압 또한 $129/81$ mmHg로 정상적인 수치를 보입니다.')).toBe(
      '혈압 또한 129/81 mmHg로 정상적인 수치를 보입니다.',
    );
  });

  it('통화 표기의 달러 기호는 수식으로 오인하지 않는다', () => {
    expect(v_dff48a('가격은 $100 이고 배송비는 $5 입니다')).toBe(
      '가격은 $100 이고 배송비는 $5 입니다',
    );
  });

  it('단위 명령과 공백이 있는 수식을 단위 글자로 바꾼다', () => {
    expect(v_dff48a('SDNN: $6\\text{ bpm}$(s) (정상)')).toBe('SDNN: 6 bpm(s) (정상)');
    expect(v_dff48a('RMSSD: $68\\text{ ms}$(s) (정상)')).toBe('RMSSD: 68 ms(s) (정상)');
    expect(v_dff48a('혈압: $14/70\\text{ mmHg}$(s) (낮음)')).toBe('혈압: 14/70 mmHg(s) (낮음)');
  });

  it('제목 표시와 굵은 글자 표시를 벗긴다', () => {
    expect(v_dff48a('### 맥파 신호(Vital Signs):')).toBe('맥파 신호(Vital Signs):');
    expect(v_dff48a('상태는 **정상**입니다.')).toBe('상태는 정상입니다.');
  });
});

describe('splitHintyEmphasis', () => {
  it('별표를 떼고 일반 강조와 주의 구간을 나눈다', () => {
    expect(v_410d4d('상태는 **정상**입니다. **주의**하세요.')).toEqual([
      { text: '상태는 ', kind: 'plain' },
      { text: '정상', kind: 'emphasis' },
      { text: '입니다. ', kind: 'plain' },
      { text: '주의', kind: 'caution' },
      { text: '하세요.', kind: 'plain' },
    ]);
  });

  it('주의·금기·경고가 들어 있는 굵은 문구는 주의로 본다', () => {
    expect(v_410d4d('**같이 쓰면 주의할 약**')).toEqual([
      { text: '같이 쓰면 주의할 약', kind: 'caution' },
    ]);
    expect(v_410d4d('**병용금기**')).toEqual([{ text: '병용금기', kind: 'caution' }]);
  });

  it('닫히지 않은 별표는 화면에 남기지 않는다', () => {
    expect(v_410d4d('정리합니다. **주의')).toEqual([
      { text: '정리합니다. 주의', kind: 'plain' },
    ]);
  });
});
