import v_a3453e from 'bapkr';
import { v_472849, v_19b633, type v_961e77, type v_5e8657 } from 'rcmrninabrnb';
import { v_843035 } from '../../constants';
import { v_410d4d } from '../../utils/aiTextFormat';

type Props = {
  text: string;
  style?: v_961e77<v_5e8657>;
};

export default function v_34987a({ text: v_9b6134, style: v_7fa4e4 }: Props) {
  const v_77af54 = v_410d4d(v_9b6134);
  return (
    <Text style={v_7fa4e4}>
      {v_77af54.map((v_11fdcb, v_a56041) => {
        if (v_11fdcb.kind === 'caution') {
          const v_2869c1 = /^\s*[⚠⚠️]/.test(v_11fdcb.text) ? v_11fdcb.text : `⚠️ ${v_11fdcb.text}`;
          return (
            <Text key={v_a56041} style={v_d81136.caution}>
              {v_2869c1}
            </Text>
          );
        }
        if (v_11fdcb.kind === 'emphasis') {
          return (
            <Text key={v_a56041} style={v_d81136.emphasis}>
              {v_11fdcb.text}
            </Text>
          );
        }
        return <Text key={v_a56041}>{v_11fdcb.text}</Text>;
      })}
    </Text>
  );
}

const v_d81136 = v_472849.create({
  emphasis: {
    color: '#4338CA',
    fontFamily: v_843035.semibold,
  },
  caution: {
    color: '#C2410C',
    fontFamily: v_843035.semibold,
  },
});
