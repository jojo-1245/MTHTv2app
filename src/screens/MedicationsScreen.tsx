import v_a3453e, { v_de06a3, v_5ab095 } from 'bapkr';
import {
  v_3094a2,
  v_19b633,
  v_9cabcb,
  v_4623af,
  v_472849,
  v_aa7413,
  v_79c4f2,
  v_cf9c33,
  v_39a996,
  v_03e392,
  v_e767d1,
  v_326be8,
  v_122070,
} from 'rcmrninabrnb';
import { v_cf763b } from 'ixigazcpvfldbecwtbvavtbi';
import { v_e0068c } from 'vvfgtwbmdpbnvhtfbtbgudicfmpscw';
import type { v_432191 } from 'xpfgrcdafpntkgxfmgxpxnedjkvmtc';
import * as v_d05ab5 from 'khtmgrssvfqqjmzoc';
import * as v_3c288d from 'bxoplsnixpmvnirxbbkstg';
import { v_9c1ec8, v_bf60de, v_1290fc } from 'wjvlskvsbzsrojdbjsl';
import { v_729608, v_1c1837 } from '../components';
import type { v_8ad91b } from '../navigation';
import { v_a0daa8 } from '../navigation';
import { v_1bfbd0, v_843035, v_ef658a, v_9b1a04 } from '../constants';
import {
  v_430c32,
  v_124fb3,
  v_2b13a0,
  v_84dad9,
  v_a82ae2,
  v_0fd77e,
  type v_863def,
  type v_bfde06,
  type v_05c24b,
  type v_4fe92e,
} from '../services/medicationsApi';
import { v_2d7e24 } from '../utils/recognizePrescriptionText';

const EMPTY_DATES: v_05c24b = {
  prescribed_on: null,
  started_on: null,
  ended_on: null,
};

type Props = v_432191<v_8ad91b, 'Medications'>;
type Mode = 'list' | 'manual' | 'scan' | 'candidates';

type DraftMed = {
  key: string;
  selected: boolean;
  display_name: string;

  ingredient_name: string;

  dosage: string;

  frequency: string;

  duration_days: string;
  ingr_code: string | null;
  item_seq: string | null;
};

const v_4dc2c4 =
  '참고용입니다. 진단·처방·복약지도가 아니며, 병용·용량은 반드시 의사·약사와 확인하세요.';

function v_714d73(v_479f05, v_8fdefa = false): string {
  const v_fd5f43 = String(v_479f05 || '');
  if (!v_8fdefa) return v_fd5f43.replace(/[^\d]/g, '');
  const v_738e47 = v_fd5f43.replace(/[^\d.]/g, '');
  const v_468545 = v_738e47.split('.');
  if (v_468545.length <= 1) return v_738e47;
  return `${v_468545[0]}.${v_468545.slice(1).join('')}`;
}

function v_930535(v_479f05): string {
  if (!v_479f05) return '';
  const v_35f85c = String(v_479f05).match(/(\d+(?:\.\d+)?)/);
  return v_35f85c?.[1] ?? '';
}

function v_f06d7b(v_479f05): string {
  if (!v_479f05) return '';
  const v_35f85c = String(v_479f05).match(/(\d+)\s*회/) || String(v_479f05).match(/(\d+)/);
  return v_35f85c?.[1] ?? '';
}

function v_90f011(c: v_bfde06, v_a56041, _dates: v_05c24b): DraftMed {
  const v_6a53fd =
    v_3f4e2e.duration_days != null
      ? String(v_3f4e2e.duration_days)
      : v_3f4e2e.duration_text?.replace(/[^\d]/g, '') || '';
  return {
    key: `cand-${v_a56041}-${v_3f4e2e.display_name}`,
    selected: true,
    display_name: v_3f4e2e.display_name || '',
    ingredient_name: v_3f4e2e.ingredient_name || '',
    dosage: v_930535(v_3f4e2e.dosage),
    frequency: v_f06d7b(v_3f4e2e.frequency),
    duration_days: v_6a53fd,
    ingr_code: v_3f4e2e.ingr_code,
    item_seq: v_3f4e2e.item_seq,
  };
}

function v_ce6ae5(_dates: v_05c24b): DraftMed {
  return {
    key: `manual-${Date.now()}`,
    selected: true,
    display_name: '',
    ingredient_name: '',
    dosage: '',
    frequency: '',
    duration_days: '',
    ingr_code: null,
    item_seq: null,
  };
}

function v_fa41c6(
  v_efba39,
  v_e883aa,
  v_4a8dbe,
  v_f91f33,
): string | null {
  const v_a52412 = [];
  if (v_efba39.trim()) v_a52412.push(`투약량: ${v_efba39.trim()}`);
  if (v_e883aa.trim()) v_a52412.push(`투여횟수: 1일 ${v_e883aa.trim()}회`);
  if (v_4a8dbe.trim()) v_a52412.push(`투약일수: ${v_4a8dbe.trim()}일`);
  if (v_f91f33?.trim()) v_a52412.push(v_f91f33.trim());
  return v_a52412.length ? v_a52412.join('\n') : null;
}

function v_4dd019(v_b3d1d6, v_6a53fd): string | null {
  const [v_64877a, v_35f85c, v_d5dda0] = v_b3d1d6.split('-').map(Number);
  if (!v_64877a || !v_35f85c || !v_d5dda0 || !Number.isFinite(v_6a53fd) || v_6a53fd < 1) return null;
  const v_a48992 = new Date(Date.UTC(v_64877a, v_35f85c - 1, v_d5dda0));
  v_a48992.setUTCDate(v_a48992.getUTCDate() + v_6a53fd - 1);
  return `${v_a48992.getUTCFullYear()}-${String(v_a48992.getUTCMonth() + 1).padStart(2, '0')}-${String(v_a48992.getUTCDate()).padStart(2, '0')}`;
}

const MedicationsScreen: v_a3453e.FC<Props> = () => {
  const { goBack: v_c7ac57, navigate: v_9b57fc } = v_a0daa8();
  const v_033e14 = v_e0068c();
  const v_9e0296 = Math.max(v_033e14.bottom, 12) + 8;

  const [v_4622b9, v_fa923c] = v_5ab095<v_863def[]>([]);
  const [v_015ea2, v_48d61d] = v_5ab095<v_4fe92e[]>([]);
  const [v_94dccf, v_e44716] = v_5ab095(0);
  const [v_683210, v_34a50a] = v_5ab095(true);
  const [v_3f8465, v_b4f1d2] = v_5ab095(false);
  const [v_34e5bb, v_038d7f] = v_5ab095<Mode>('list');

  const [v_4f92b5, v_9448f9] = v_5ab095('');
  const [v_845549, v_3710fd] = v_5ab095('');
  const [v_8cbdef, v_0cdf7e] = v_5ab095('');
  const [v_689989, v_40af26] = v_5ab095('');
  const [v_7875b2, v_72247c] = v_5ab095('');

  const [v_52457f, v_e9de32] = v_5ab095<string | null>(null);
  const [v_8dd2d8, v_f08123] = v_5ab095('');
  const [v_2a21dc, v_d94155] = v_5ab095(false);
  const [v_f39be5, v_85f093] = v_5ab095<string | undefined>();
  const [v_2ef505, v_d6f38d] = v_5ab095<v_05c24b>(v_a0c2ab);
  const [v_96df26, v_4632c5] = v_5ab095<DraftMed[]>([]);
  const [v_7674cb, v_fa6444] = v_5ab095(false);

  const v_1a1b9b = v_de06a3(async () => {
    v_34a50a(true);
    try {
      const [v_44f6af, v_4cc59f] = await Promise.all([v_430c32(), v_0fd77e()]);
      v_fa923c(v_44f6af);
      v_48d61d(v_4cc59f.pairs);
      v_e44716(v_4cc59f.tabooCount);
    } catch (v_9e86fd) {
      console.log('[Medications] load fail', v_9e86fd?.message);
      v_03e392.alert('불러오기 실패', v_9e86fd?.response?.data?.error?.message || v_9e86fd?.message || '다시 시도해 주세요.');
    } finally {
      v_34a50a(false);
    }
  }, []);

  v_cf763b(
    v_de06a3(() => {
      void v_1a1b9b();
    }, [v_1a1b9b]),
  );

  const v_d051bc = () => {
    v_e9de32(null);
    v_f08123('');
    v_85f093(undefined);
    v_d6f38d(v_a0c2ab);
    v_4632c5([]);
    v_fa6444(false);
  };

  const v_cf5469 = () => {
    v_038d7f('list');
    v_9448f9('');
    v_3710fd('');
    v_0cdf7e('');
    v_40af26('');
    v_72247c('');
    v_d051bc();
  };

  const v_dbc460 = (v_b24339, v_17dc8a) => {
    v_4632c5((v_ba2215) => v_ba2215.map((v_d5dda0) => (v_d5dda0.key === v_b24339 ? { ...v_d5dda0, ...v_17dc8a } : v_d5dda0)));
  };

  const v_ca8d48 = (v_b24339) => {
    v_4632c5((v_ba2215) => {
      const v_a448ad = v_ba2215.filter((v_d5dda0) => v_d5dda0.key !== v_b24339);
      return v_a448ad.length ? v_a448ad : [v_ce6ae5(v_2ef505)];
    });
  };

  const v_9bb421 = (item: v_863def) => {
    v_03e392.alert('복용약 삭제', `"${v_8c0b26.display_name}"을(를) 삭제할까요?`, [
      { text: '취소', style: 'cancel' },
      {
        text: '삭제',
        style: 'destructive',
        onPress: async () => {
          try {
            await v_2b13a0(v_8c0b26.id);
            await v_1a1b9b();
          } catch (v_9e86fd) {
            v_03e392.alert('삭제 실패', v_9e86fd?.response?.data?.error?.message || v_9e86fd?.message || '');
          }
        },
      },
    ]);
  };

  const v_c0ae7f = async () => {
    const v_1833e7 = v_4f92b5.trim();
    if (!v_1833e7) {
      v_03e392.alert('입력 필요', '약 이름을 입력해 주세요.');
      return;
    }
    v_b4f1d2(true);
    try {
      await v_124fb3({
        display_name: v_1833e7,
        notes: v_fa41c6(v_845549, v_8cbdef, v_689989, v_7875b2),
        source: 'manual',
      });
      v_cf5469();
      await v_1a1b9b();
    } catch (v_9e86fd) {
      v_03e392.alert('저장 실패', v_9e86fd?.response?.data?.error?.message || v_9e86fd?.message || '');
    } finally {
      v_b4f1d2(false);
    }
  };

  const v_78f9dc = async (v_479f05) => {
    const v_9b6134 = v_479f05.trim();
    if (!v_9b6134) {
      v_03e392.alert('텍스트 없음', '사진에서 글자를 찾지 못했습니다. 직접 수정한 뒤 추출해 주세요.');
      return;
    }
    v_b4f1d2(true);
    try {
      const v_43c42e = await v_84dad9(v_9b6134);
      const v_00b42c = v_43c42e.dates ?? v_a0c2ab;
      v_85f093(v_43c42e.ocr_job_id);
      v_d6f38d(v_00b42c);
      if (v_43c42e.candidates.length === 0) {
        v_4632c5([v_ce6ae5(v_00b42c)]);
        v_03e392.alert(
          '약 정보 없음',
          '추출된 약이 없습니다. 아래 칸에 약·투약량·투약기간을 직접 입력해 주세요.',
        );
      } else {
        v_4632c5(v_43c42e.candidates.map((v_3f4e2e, v_ebec57) => v_90f011(v_3f4e2e, v_ebec57, v_00b42c)));
      }
      v_038d7f('candidates');
    } catch (v_9e86fd) {
      v_03e392.alert('추출 실패', v_9e86fd?.response?.data?.error?.message || v_9e86fd?.message || '');
    } finally {
      v_b4f1d2(false);
    }
  };

  const v_0a2dd2 = async (v_cd1446) => {
    v_d94155(true);
    try {
      let v_cc2949 = v_cd1446;
      try {
        const v_2d3c27 = await v_3c288d.manipulateAsync(
          v_cd1446,
          [{ resize: { width: 1600 } }],
          { compress: 0.85, format: v_3c288d.SaveFormat.JPEG },
        );
        if (v_2d3c27?.uri) v_cc2949 = v_2d3c27.uri;
      } catch {

      }
      const v_9b6134 = await v_2d7e24(v_cc2949);
      v_f08123(v_9b6134);
      if (!v_9b6134.trim()) {
        v_d6f38d(v_a0c2ab);
        v_4632c5([v_ce6ae5(v_a0c2ab)]);
        v_038d7f('candidates');
        v_03e392.alert(
          'OCR 결과 없음',
          '글자를 읽지 못했습니다. 확인 화면에서 약 정보를 직접 입력할 수 있습니다.',
        );
        return;
      }
      await v_78f9dc(v_9b6134);
    } catch (v_9e86fd) {
      v_03e392.alert(
        'OCR 실패',
        v_9e86fd?.message ||
          '글자 인식에 실패했습니다. 확인 화면에서 직접 입력하거나 다시 촬영해 주세요.',
      );
      v_4632c5([v_ce6ae5(v_2ef505)]);
      v_038d7f('candidates');
    } finally {
      v_d94155(false);
    }
  };

  const v_2e22e6 = async (v_a13c2e) => {
    if (v_a13c2e === 'camera') {
      const { status: v_d308b5 } = await v_d05ab5.requestCameraPermissionsAsync();
      if (v_d308b5 !== 'granted') {
        v_03e392.alert('권한 필요', '카메라 권한이 필요합니다.');
        return;
      }
    } else {
      const { status: v_d308b5 } = await v_d05ab5.requestMediaLibraryPermissionsAsync();
      if (v_d308b5 !== 'granted') {
        v_03e392.alert('권한 필요', '사진 접근 권한이 필요합니다.');
        return;
      }
    }
    const v_43c42e =
      v_a13c2e === 'camera'
        ? await v_d05ab5.launchCameraAsync({
            mediaTypes: ['images'],
            quality: 0.8,
          })
        : await v_d05ab5.launchImageLibraryAsync({
            mediaTypes: ['images'],
            quality: 0.8,
          });
    if (v_43c42e.canceled || !v_43c42e.assets?.[0]?.uri) return;
    const v_cd1446 = v_43c42e.assets[0].uri;
    v_e9de32(v_cd1446);
    v_f08123('');
    v_038d7f('scan');
    await v_0a2dd2(v_cd1446);
  };

  const v_6e257a = async () => {
    const v_07fb2e = v_96df26.filter((v_d5dda0) => v_d5dda0.selected && v_d5dda0.display_name.trim());
    if (v_07fb2e.length === 0) {
      v_03e392.alert('선택 필요', '저장할 약 이름을 입력·선택해 주세요.');
      return;
    }
    v_b4f1d2(true);
    try {
      await v_a82ae2({
        ocr_job_id: v_f39be5,
        dates: v_2ef505,
        items: v_07fb2e.map((v_d5dda0) => {
          const v_0f697b = Number(v_d5dda0.duration_days.trim());
          const v_4c6dd7 =
            v_2ef505.started_on || v_2ef505.prescribed_on || null;
          const v_eb62d7 =
            (Number.isFinite(v_0f697b) && v_0f697b > 0 && v_4c6dd7
              ? v_4dd019(v_4c6dd7, v_0f697b)
              : null) || v_2ef505.ended_on;
          return {
            display_name: v_d5dda0.display_name.trim(),
            ingredient_name: v_d5dda0.ingredient_name.trim() || null,
            ingr_code: v_d5dda0.ingr_code,
            item_seq: v_d5dda0.item_seq,
            dosage: v_d5dda0.dosage.trim() || null,
            frequency: v_d5dda0.frequency.trim() ? `1일 ${v_d5dda0.frequency.trim()}회` : null,
            duration_text: Number.isFinite(v_0f697b) && v_0f697b > 0 ? `${v_0f697b}일` : null,
            duration_days: Number.isFinite(v_0f697b) && v_0f697b > 0 ? v_0f697b : null,
            started_on: v_4c6dd7,
            ended_on: v_eb62d7,
          };
        }),
      });
      v_cf5469();
      await v_1a1b9b();
    } catch (v_9e86fd) {
      v_03e392.alert('저장 실패', v_9e86fd?.response?.data?.error?.message || v_9e86fd?.message || '');
    } finally {
      v_b4f1d2(false);
    }
  };

  const v_fcf6ec = ({ item: v_8c0b26 }: { item: v_863def }) => (
    <View style={v_d81136.card}>
      <View style={v_d81136.cardBody}>
        <Text style={v_d81136.cardTitle}>{v_8c0b26.display_name}</Text>
        {!!v_8c0b26.notes && <Text style={v_d81136.cardSub}>{v_8c0b26.notes}</Text>}
        <View style={v_d81136.cardMetaRow}>
          <View style={v_d81136.chip}>
            <Text style={v_d81136.chipText}>
              {v_8c0b26.source === 'ocr' ? '촬영' : v_8c0b26.source === 'manual' ? '직접입력' : v_8c0b26.source}
            </Text>
          </View>
          {(v_8c0b26.started_on || v_8c0b26.ended_on) && (
            <Text style={v_d81136.cardMeta}>
              {v_8c0b26.started_on || '?'}
              {v_8c0b26.ended_on ? ` – ${v_8c0b26.ended_on}` : ''}
            </Text>
          )}
        </View>
      </View>
      <TouchableOpacity onPress={() => v_9bb421(v_8c0b26)} hitSlop={12} style={v_d81136.deleteBtn}>
        <Trash2 size={18} color="#EF4444" strokeWidth={2} />
      </TouchableOpacity>
    </View>
  );

  return (
    <MainLayout activeKey="home">
      <Header title="내 복용약" onBackPress={v_c7ac57} showBackButton />
      <View style={v_d81136.screenBody}>
        <View style={v_d81136.disclaimer}>
          <Text style={v_d81136.disclaimerText}>{v_4dc2c4}</Text>
        </View>

        {v_015ea2.length > 0 && (
          <View style={[v_d81136.warnBox, v_94dccf > 0 && v_d81136.warnBoxStrong]}>
            <Text style={v_d81136.warnTitle}>
              상호작용 참고 {v_015ea2.length}건{v_94dccf > 0 ? ` · 금기 추정 ${v_94dccf}` : ''}
            </Text>
            <Text style={v_d81136.warnSub} numberOfLines={3}>
              {v_015ea2
                .filter((v_e2a85c) => v_e2a85c.grade === 'taboo')
                .concat(v_015ea2.filter((v_e2a85c) => v_e2a85c.grade !== 'taboo'))
                .slice(0, 3)
                .map((v_e2a85c) => `${v_e2a85c.left.display_name} × ${v_e2a85c.right.display_name}`)
                .join(' · ')}
            </Text>
          </View>
        )}

        {v_683210 ? (
          <View style={v_d81136.center}>
            <ActivityIndicator color={v_1bfbd0.bluePrimary} />
          </View>
        ) : (
          <FlatList
            data={v_4622b9}
            keyExtractor={(v_23805a) => String(v_23805a.id)}
            renderItem={v_fcf6ec}
            contentContainerStyle={v_d81136.list}
            ListEmptyComponent={
              <View style={v_d81136.emptyWrap}>
                <View style={v_d81136.emptyIcon}>
                  <Text style={v_d81136.emptyIconText}>Rx</Text>
                </View>
                <Text style={v_d81136.emptyTitle}>등록된 복용약이 없어요</Text>
                <Text style={v_d81136.empty}>
                  처방전·약봉투를 촬영하거나{'\n'}직접 입력으로 추가해 보세요.
                </Text>
              </View>
            }
          />
        )}

        <View style={v_d81136.actions}>
          <TouchableOpacity
            style={[v_d81136.actionBtn, v_d81136.actionSecondary]}
            onPress={() => v_038d7f('manual')}
            activeOpacity={0.85}
          >
            <Text style={v_d81136.actionSecondaryText}>직접 입력</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[v_d81136.actionBtn, v_d81136.actionPrimary]}
            activeOpacity={0.9}
            onPress={() => {
              v_03e392.alert('처방전·약봉투', '촬영 또는 앨범에서 선택하세요.', [
                { text: '취소', style: 'cancel' },
                { text: '카메라', onPress: () => void v_2e22e6('camera') },
                { text: '앨범', onPress: () => void v_2e22e6('library') },
                {
                  text: '텍스트만',
                  onPress: () => {
                    v_d051bc();
                    v_038d7f('scan');
                  },
                },
              ]);
            }}
          >
            <Text style={v_d81136.actionPrimaryText}>촬영·추출</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={v_d81136.hintyLink}
          onPress={() =>
            v_9b57fc('Chat', {
              autoSendInitial: true,
              initialSearchText:
                '내 복용약·추천 건기식·식품주의·e약은요 참고 블록을 바탕으로, 아래 형식으로 자세히 정리해줘. 각 섹션 불릿 2~5개, 약·제품명 포함.\n\n① 같이 쓰면 주의할 약 (복용약끼리, DUR)\n② 추천 건기식과 복용약 (금기/주의/식품주의 문구)\n③ 음식·건기식 섭취 주의\n④ e약은요 상세 (있으면 약별 효능·상호작용·주의 인용, 없으면 미수록이라고 명시)\n⑤ 한 줄: 참고용·약사·의사 상담\n\n근거에 없는 조합은 만들지 마. 용량·중단·복용 지시 금지.',
            })
          }
        >
          <Text style={v_d81136.hintyLinkText}>힌티에서 복용약·건기식 상담</Text>
          <Text style={v_d81136.hintyLinkSub}>누르면 상담이 바로 시작됩니다</Text>
        </TouchableOpacity>
      </View>

      <Modal visible={v_34e5bb === 'manual'} animationType="slide" transparent onRequestClose={v_cf5469}>
        <KeyboardAvoidingView
          style={v_d81136.modalOverlay}
          behavior={v_326be8.OS === 'ios' ? 'padding' : undefined}
        >
          <View style={[v_d81136.modalSheet, { paddingBottom: v_9e0296 }]}>
            <View style={v_d81136.sheetHandle} />
            <ScrollView keyboardShouldPersistTaps="handled">
              <Text style={v_d81136.modalTitle}>직접 입력</Text>
              <Text style={v_d81136.fieldLabel}>약 이름</Text>
              <TextInput
                style={v_d81136.input}
                placeholder="약 이름 (필수)"
                placeholderTextColor="#9CA3AF"
                value={v_4f92b5}
                onChangeText={v_9448f9}
              />
              <View style={v_d81136.row2}>
                <View style={{ flex: 1 }}>
                  <Text style={v_d81136.fieldLabel}>투약량</Text>
                  <TextInput
                    style={v_d81136.input}
                    placeholder="숫자"
                    placeholderTextColor="#9CA3AF"
                    value={v_845549}
                    keyboardType="decimal-pad"
                    onChangeText={(v_8d41d7) => v_3710fd(v_714d73(v_8d41d7, true))}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={v_d81136.fieldLabel}>1일 투여횟수</Text>
                  <TextInput
                    style={v_d81136.input}
                    placeholder="숫자"
                    placeholderTextColor="#9CA3AF"
                    value={v_8cbdef}
                    keyboardType="number-pad"
                    onChangeText={(v_8d41d7) => v_0cdf7e(v_714d73(v_8d41d7))}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={v_d81136.fieldLabel}>투약일수</Text>
                  <TextInput
                    style={v_d81136.input}
                    placeholder="숫자"
                    placeholderTextColor="#9CA3AF"
                    value={v_689989}
                    keyboardType="number-pad"
                    onChangeText={(v_8d41d7) => v_40af26(v_714d73(v_8d41d7))}
                  />
                </View>
              </View>
              <TextInput
                style={[v_d81136.input, v_d81136.inputMulti]}
                placeholder="메모 (선택)"
                placeholderTextColor="#9CA3AF"
                value={v_7875b2}
                onChangeText={v_72247c}
                multiline
              />
              <View style={v_d81136.modalActions}>
                <TouchableOpacity style={v_d81136.modalCancel} onPress={v_cf5469} disabled={v_3f8465}>
                  <Text style={v_d81136.modalCancelText}>취소</Text>
                </TouchableOpacity>
                <TouchableOpacity style={v_d81136.modalOk} onPress={() => void v_c0ae7f()} disabled={v_3f8465}>
                  {v_3f8465 ? <ActivityIndicator color="#fff" /> : <Text style={v_d81136.modalOkText}>저장</Text>}
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      <Modal
        visible={v_34e5bb === 'scan' || v_34e5bb === 'candidates'}
        animationType="slide"
        transparent
        onRequestClose={v_cf5469}
      >
        <KeyboardAvoidingView
          style={v_d81136.modalOverlay}
          behavior={v_326be8.OS === 'ios' ? 'padding' : undefined}
        >
          <View style={[v_d81136.modalSheet, v_d81136.modalSheetTall, { paddingBottom: v_9e0296 }]}>
            <View style={v_d81136.sheetHandle} />
            <ScrollView
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={{ paddingBottom: 12 }}
            >
              <Text style={v_d81136.modalTitle}>
                {v_34e5bb === 'candidates' ? '추출 결과 확인' : '처방전·약봉투 입력'}
              </Text>
              {!!v_52457f && (
                <Image source={{ uri: v_52457f }} style={v_d81136.preview} resizeMode="contain" />
              )}
              {v_34e5bb === 'scan' && (
                <>
                  {(v_2a21dc || v_3f8465) && (
                    <View style={v_d81136.ocrBusyRow}>
                      <ActivityIndicator color={v_1bfbd0.bluePrimary} />
                      <Text style={v_d81136.help}>
                        {v_2a21dc ? '사진에서 글자 인식 중…' : '날짜·약·투약정보 추출 중…'}
                      </Text>
                    </View>
                  )}
                  <Text style={v_d81136.help}>
                    촬영 후 날짜·약·투약량·투약기간을 추립니다. 없는 항목은 다음 화면에서 직접 입력하세요.
                  </Text>
                  <TouchableOpacity onPress={() => v_fa6444((v_81e2ef) => !v_81e2ef)} style={v_d81136.rawToggle}>
                    <Text style={v_d81136.rawToggleText}>
                      {v_7674cb ? 'OCR 원문 닫기' : 'OCR 원문 보기·수정'}
                    </Text>
                  </TouchableOpacity>
                  {v_7674cb && (
                    <TextInput
                      style={[v_d81136.input, v_d81136.inputMultiTall]}
                      placeholder="OCR 원문"
                      placeholderTextColor="#9CA3AF"
                      value={v_8dd2d8}
                      onChangeText={v_f08123}
                      multiline
                      textAlignVertical="top"
                      editable={!v_2a21dc && !v_3f8465}
                    />
                  )}
                  <View style={v_d81136.modalActions}>
                    <TouchableOpacity
                      style={v_d81136.modalCancel}
                      onPress={v_cf5469}
                      disabled={v_3f8465 || v_2a21dc}
                    >
                      <Text style={v_d81136.modalCancelText}>취소</Text>
                    </TouchableOpacity>
                    {!!v_52457f && (
                      <TouchableOpacity
                        style={v_d81136.modalCancel}
                        onPress={() => void v_0a2dd2(v_52457f)}
                        disabled={v_3f8465 || v_2a21dc}
                      >
                        <Text style={v_d81136.modalCancelText}>다시 인식</Text>
                      </TouchableOpacity>
                    )}
                    <TouchableOpacity
                      style={v_d81136.modalOk}
                      onPress={() => void v_78f9dc(v_8dd2d8)}
                      disabled={v_3f8465 || v_2a21dc}
                    >
                      {v_3f8465 ? (
                        <ActivityIndicator color="#fff" />
                      ) : (
                        <Text style={v_d81136.modalOkText}>추출</Text>
                      )}
                    </TouchableOpacity>
                  </View>
                </>
              )}
              {v_34e5bb === 'candidates' && (
                <>
                  <View style={v_d81136.dateBox}>
                    <Text style={v_d81136.dateTitle}>공통 날짜 (직접 수정 가능)</Text>
                    <Text style={v_d81136.fieldLabel}>처방·조제일</Text>
                    <TextInput
                      style={v_d81136.input}
                      placeholder="YYYY-MM-DD"
                      placeholderTextColor="#9CA3AF"
                      value={v_2ef505.prescribed_on || ''}
                      onChangeText={(v_8d41d7) =>
                        v_d6f38d((v_d5dda0) => ({ ...v_d5dda0, prescribed_on: v_8d41d7.trim() || null }))
                      }
                      autoCapitalize="none"
                    />
                    <Text style={v_d81136.fieldLabel}>투약 시작</Text>
                    <TextInput
                      style={v_d81136.input}
                      placeholder="YYYY-MM-DD"
                      placeholderTextColor="#9CA3AF"
                      value={v_2ef505.started_on || ''}
                      onChangeText={(v_8d41d7) =>
                        v_d6f38d((v_d5dda0) => ({ ...v_d5dda0, started_on: v_8d41d7.trim() || null }))
                      }
                      autoCapitalize="none"
                    />
                    <Text style={v_d81136.fieldLabel}>투약 종료</Text>
                    <TextInput
                      style={v_d81136.input}
                      placeholder="YYYY-MM-DD"
                      placeholderTextColor="#9CA3AF"
                      value={v_2ef505.ended_on || ''}
                      onChangeText={(v_8d41d7) =>
                        v_d6f38d((v_d5dda0) => ({ ...v_d5dda0, ended_on: v_8d41d7.trim() || null }))
                      }
                      autoCapitalize="none"
                    />
                  </View>

                  <Text style={v_d81136.dateTitle}>약 (숫자만 입력 · 없을 때만 수정)</Text>
                  {v_96df26.map((v_d5dda0) => (
                    <View key={v_d5dda0.key} style={[v_d81136.candRow, v_d5dda0.selected && v_d81136.candRowOn]}>
                      <View style={v_d81136.draftHeader}>
                        <Text style={[v_d81136.fieldLabel, { marginBottom: 0 }]}>약 이름</Text>
                        <View style={v_d81136.draftActions}>
                          <TouchableOpacity
                            onPress={() => v_dbc460(v_d5dda0.key, { selected: !v_d5dda0.selected })}
                            hitSlop={10}
                            style={v_d81136.iconBtn}
                          >
                            {v_d5dda0.selected ? (
                              <CheckCircle2 size={22} color={v_1bfbd0.bluePrimary} strokeWidth={2} />
                            ) : (
                              <Circle size={22} color="#9CA3AF" strokeWidth={2} />
                            )}
                          </TouchableOpacity>
                          <TouchableOpacity
                            onPress={() => v_ca8d48(v_d5dda0.key)}
                            hitSlop={10}
                            style={v_d81136.iconBtn}
                          >
                            <Trash2 size={20} color="#EF4444" strokeWidth={2} />
                          </TouchableOpacity>
                        </View>
                      </View>
                      <TextInput
                        style={v_d81136.input}
                        placeholder="약 이름"
                        placeholderTextColor="#9CA3AF"
                        value={v_d5dda0.display_name}
                        onChangeText={(v_8d41d7) => v_dbc460(v_d5dda0.key, { display_name: v_8d41d7 })}
                      />
                      <View style={v_d81136.row2}>
                        <View style={{ flex: 1 }}>
                          <Text style={v_d81136.fieldLabel}>투약량</Text>
                          <TextInput
                            style={v_d81136.input}
                            placeholder="숫자"
                            placeholderTextColor="#9CA3AF"
                            value={v_d5dda0.dosage}
                            keyboardType="decimal-pad"
                            onChangeText={(v_8d41d7) =>
                              v_dbc460(v_d5dda0.key, { dosage: v_714d73(v_8d41d7, true) })
                            }
                          />
                        </View>
                        <View style={{ flex: 1 }}>
                          <Text style={v_d81136.fieldLabel}>1일 횟수</Text>
                          <TextInput
                            style={v_d81136.input}
                            placeholder="숫자"
                            placeholderTextColor="#9CA3AF"
                            value={v_d5dda0.frequency}
                            keyboardType="number-pad"
                            onChangeText={(v_8d41d7) =>
                              v_dbc460(v_d5dda0.key, { frequency: v_714d73(v_8d41d7) })
                            }
                          />
                        </View>
                        <View style={{ flex: 1 }}>
                          <Text style={v_d81136.fieldLabel}>투약일수</Text>
                          <TextInput
                            style={v_d81136.input}
                            placeholder="숫자"
                            placeholderTextColor="#9CA3AF"
                            value={v_d5dda0.duration_days}
                            keyboardType="number-pad"
                            onChangeText={(v_8d41d7) =>
                              v_dbc460(v_d5dda0.key, { duration_days: v_714d73(v_8d41d7) })
                            }
                          />
                        </View>
                      </View>
                    </View>
                  ))}

                  <TouchableOpacity
                    style={v_d81136.addMedBtn}
                    onPress={() => v_4632c5((v_ba2215) => [...v_ba2215, v_ce6ae5(v_2ef505)])}
                  >
                    <Text style={v_d81136.addMedText}>+ 약 직접 추가</Text>
                  </TouchableOpacity>

                  <View style={v_d81136.modalActions}>
                    <TouchableOpacity
                      style={v_d81136.modalCancel}
                      onPress={() => v_038d7f('scan')}
                      disabled={v_3f8465}
                    >
                      <Text style={v_d81136.modalCancelText}>다시</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={v_d81136.modalOk}
                      onPress={() => void v_6e257a()}
                      disabled={v_3f8465}
                    >
                      {v_3f8465 ? (
                        <ActivityIndicator color="#fff" />
                      ) : (
                        <Text style={v_d81136.modalOkText}>선택 저장</Text>
                      )}
                    </TouchableOpacity>
                  </View>
                </>
              )}
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </MainLayout>
  );
};

const v_13cf2e = v_1bfbd0.bluePrimary;
const v_10ea45 = '#D1D5DB';

const v_d81136 = v_472849.create({
  screenBody: {
    flex: 1,
    backgroundColor: '#fff',
  },
  disclaimer: {
    marginHorizontal: v_9b1a04.large,
    marginTop: v_9b1a04.small,
    marginBottom: v_9b1a04.small,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: v_10ea45,
  },
  disclaimerText: {
    fontFamily: v_843035.regular,
    fontSize: v_ef658a.small,
    color: '#4B5563',
    lineHeight: 18,
  },
  warnBox: {
    marginHorizontal: v_9b1a04.large,
    marginBottom: v_9b1a04.small,
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: v_10ea45,
  },
  warnBoxStrong: {
    borderColor: '#FCA5A5',
  },
  warnTitle: {
    fontFamily: v_843035.semibold,
    fontSize: v_ef658a.medium,
    color: v_1bfbd0.text,
    marginBottom: 4,
  },
  warnSub: {
    fontFamily: v_843035.regular,
    fontSize: v_ef658a.small,
    color: '#6B7280',
  },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  list: { paddingHorizontal: v_9b1a04.large, paddingBottom: 24, flexGrow: 1 },
  emptyWrap: {
    alignItems: 'center',
    marginTop: 48,
    paddingHorizontal: 24,
  },
  emptyIcon: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: v_10ea45,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  emptyIconText: {
    fontFamily: v_843035.semibold,
    fontSize: v_ef658a.large,
    color: v_13cf2e,
  },
  emptyTitle: {
    fontFamily: v_843035.semibold,
    fontSize: v_ef658a.large,
    color: v_1bfbd0.text,
    marginBottom: 6,
  },
  empty: {
    fontFamily: v_843035.regular,
    fontSize: v_ef658a.medium,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 22,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: v_10ea45,
  },
  cardBody: { flex: 1 },
  cardTitle: {
    fontFamily: v_843035.semibold,
    fontSize: v_ef658a.large,
    color: v_1bfbd0.text,
  },
  cardSub: {
    fontFamily: v_843035.regular,
    fontSize: v_ef658a.medium,
    color: '#6B7280',
    marginTop: 4,
  },
  cardMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 10,
  },
  chip: {
    backgroundColor: '#fff',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: v_10ea45,
  },
  chipText: {
    fontFamily: v_843035.medium,
    fontSize: v_ef658a.small,
    color: '#4B5563',
  },
  cardMeta: {
    fontFamily: v_843035.regular,
    fontSize: v_ef658a.small,
    color: '#9CA3AF',
  },
  deleteBtn: {
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  deleteText: {
    fontFamily: v_843035.medium,
    fontSize: v_ef658a.medium,
    color: '#EF4444',
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: v_9b1a04.large,
    paddingBottom: 8,
  },
  actionBtn: {
    flex: 1,
    height: 52,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionPrimary: {
    backgroundColor: v_13cf2e,
  },
  actionSecondary: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: v_10ea45,
  },
  actionPrimaryText: {
    fontFamily: v_843035.semibold,
    fontSize: v_ef658a.large,
    color: '#fff',
  },
  actionSecondaryText: {
    fontFamily: v_843035.semibold,
    fontSize: v_ef658a.large,
    color: v_13cf2e,
  },
  hintyLink: { alignItems: 'center', paddingBottom: 16, paddingTop: 6 },
  hintyLinkText: {
    fontFamily: v_843035.medium,
    fontSize: v_ef658a.medium,
    color: v_13cf2e,
  },
  hintyLinkSub: {
    marginTop: 4,
    fontFamily: v_843035.regular,
    fontSize: v_ef658a.small,
    color: '#64748B',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.42)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: v_9b1a04.large,
    paddingTop: 10,
    maxHeight: '92%',
  },
  modalSheetTall: { minHeight: '75%' },
  sheetHandle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 999,
    backgroundColor: '#D1D5DB',
    marginBottom: 14,
  },
  modalTitle: {
    fontFamily: v_843035.semibold,
    fontSize: v_ef658a.xlarge,
    color: v_1bfbd0.text,
    marginBottom: 14,
  },
  help: {
    fontFamily: v_843035.regular,
    fontSize: v_ef658a.medium,
    color: '#6B7280',
    marginBottom: 10,
    lineHeight: 20,
  },
  fieldLabel: {
    fontFamily: v_843035.medium,
    fontSize: v_ef658a.small,
    color: '#6B7280',
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: v_10ea45,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontFamily: v_843035.regular,
    fontSize: v_ef658a.large,
    color: v_1bfbd0.text,
    marginBottom: 10,
    backgroundColor: '#FFFFFF',
  },
  inputMulti: { minHeight: 72, textAlignVertical: 'top' },
  inputMultiTall: { minHeight: 140, textAlignVertical: 'top' },
  preview: {
    width: '100%',
    height: 148,
    borderRadius: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: v_10ea45,
    marginBottom: 12,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
    marginBottom: 4,
  },
  modalCancel: {
    flex: 1,
    height: 52,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: v_10ea45,
  },
  modalCancelText: {
    fontFamily: v_843035.medium,
    fontSize: v_ef658a.large,
    color: '#4B5563',
  },
  modalOk: {
    flex: 1,
    height: 52,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: v_13cf2e,
  },
  modalOkText: {
    fontFamily: v_843035.semibold,
    fontSize: v_ef658a.large,
    color: '#fff',
  },
  candRow: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: v_10ea45,
    marginBottom: 12,
    backgroundColor: '#fff',
  },
  candRowOn: {
    borderColor: '#93C5FD',
    backgroundColor: 'rgba(59, 114, 242, 0.06)',
  },
  draftActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  iconBtn: {
    padding: 6,
  },
  ocrBusyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  rawToggle: { marginBottom: 10 },
  rawToggleText: {
    fontFamily: v_843035.medium,
    fontSize: v_ef658a.medium,
    color: v_13cf2e,
  },
  dateBox: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: v_10ea45,
  },
  dateTitle: {
    fontFamily: v_843035.semibold,
    fontSize: v_ef658a.medium,
    color: v_1bfbd0.text,
    marginBottom: 10,
  },
  row2: { flexDirection: 'row', gap: 8 },
  addMedBtn: {
    alignItems: 'center',
    paddingVertical: 14,
    marginBottom: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: v_10ea45,
    borderStyle: 'dashed',
    backgroundColor: '#fff',
  },
  addMedText: {
    fontFamily: v_843035.medium,
    fontSize: v_ef658a.medium,
    color: v_13cf2e,
  },
  draftHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
});

export default v_e6ea55;
