import v_a3453e, { v_4a8ba2, v_df9f57, v_5ab095 } from 'bapkr';
import {
  v_122070,
  v_472849,
  v_19b633,
  v_4623af,
  v_e45a99,
  v_3094a2,
} from 'rcmrninabrnb';
import { v_1bfbd0, v_843035, v_9b1a04 } from '../../constants';
import { v_15cd36, v_729608, v_5427ed, v_cb41de } from '../../components';
import { v_b00d6f } from '../../hooks';
import { v_acfdec } from 'vvfgtwbmdpbnvhtfbtbgudicfmpscw';

import { v_772971 } from 'jmpfvteuuztnp';

interface VerificationCodeTemplateProps {
  title: string;
  subtitle: v_4a8ba2;
  onBack: () => void;
  onVerify: (code: string) => void;
  resendLabel?: string;
  onResend?: () => void;
  codeLength?: number;
}

const v_5db486 = 30 * 60 * 1000; 

export const VerificationCodeTemplate: v_a3453e.FC<VerificationCodeTemplateProps> = ({
  title: v_9f1622,
  subtitle: v_dda473,
  onBack: v_64ccfb,
  onVerify: v_72a8c5,
  resendLabel: v_94d343,
  onResend: v_6ee6a9,
  codeLength: v_5db458 = 4,
}) => {
  const { t: v_8d41d7 } = v_772971();
  const { height: v_27c8f7, fontScale: v_14816d } = v_e45a99();
  const [v_c99bd2, v_537cbb] = v_5ab095('');
  const [v_f74c59, v_a173ea] = v_5ab095(false);
  const { formatted: v_864a3e, reset: v_487a25 } = v_b00d6f(v_5db486);

  const v_d2cc8b = v_94d343 || v_8d41d7('email_verification.resend_label');

  const v_82ef0e = v_df9f57(() => {
    const v_a37637 = Math.min(Math.max(v_14816d || 1, 1), 1.15);
    const v_c22a7a = v_27c8f7 < 720 || v_14816d > 1.1;
    const v_5f8abb = v_c22a7a ? 10 : v_9b1a04.large;
    const v_0b4ee5 = Math.round((v_c22a7a ? 22 : 28) * v_a37637);
    return { keyPad: v_5f8abb, keyFont: v_0b4ee5, compact: v_c22a7a };
  }, [v_14816d, v_27c8f7]);

  const v_83b05b = () => {
    if (v_c99bd2.length !== v_5db458) {
      v_a173ea(true);
      return;
    }
    v_a173ea(false);
    v_72a8c5(v_c99bd2);
  };

  const v_cf9840 = () => {
    v_537cbb('');
    v_a173ea(false);
    v_487a25();
    v_6ee6a9?.();
  };

  const v_fceada = (v_3b402b) => {
    if (v_c99bd2.length < v_5db458) {
      const v_c5fae4 = v_c99bd2 + v_3b402b;
      v_537cbb(v_c5fae4);
      if (v_f74c59 && v_c5fae4.length === v_5db458) {
        v_a173ea(false);
      }
    }
  };

  const v_57fac2 = () => {
    if (v_c99bd2.length > 0) {
      v_537cbb(v_c99bd2.slice(0, -1));
      v_a173ea(false);
    }
  };

  const v_fa5a04 = typeof v_dda473 === 'string' ? v_dda473 : undefined;
  const v_9b51a6 = typeof v_dda473 === 'string' ? undefined : v_dda473;

  return (
    <View style={v_d81136.screen}>
      <Header
        title={v_9f1622}
        subtitle={v_fa5a04}
        bottomContent={v_9b51a6}
        showBackButton
        onBackPress={v_64ccfb}
      />
      <SafeAreaView style={v_d81136.screen} edges={['bottom', 'left', 'right']}>
        {}
        <ScrollView
          style={v_d81136.contentScroll}
          contentContainerStyle={v_d81136.contentScrollInner}
          keyboardShouldPersistTaps="handled"
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          <View style={v_d81136.body}>
            <OtpInput
              value={v_c99bd2}
              length={v_5db458}
              onChange={v_537cbb}
              showError={v_f74c59}
              editable={false}
            />

            <View style={v_d81136.resendRow}>
              <Text
                style={v_d81136.resendText}
                maxFontSizeMultiplier={1.2}
              >
                {v_d2cc8b}
                <Text style={v_d81136.highlightText}> {v_864a3e}</Text>
              </Text>
              <TouchableOpacity onPress={v_cf9840}>
                <Text style={v_d81136.resendButton} maxFontSizeMultiplier={1.2}>
                  {v_8d41d7('email_verification.resend')}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>

        <View style={v_d81136.footer}>
          <View style={v_d81136.verifyBar}>
            <PrimaryButton title={v_8d41d7('email_verification.verify_btn')} onPress={v_83b05b} />
          </View>
          <CustomNumberPad
            onPress={v_fceada}
            onDelete={v_57fac2}
            keyPaddingVertical={v_82ef0e.keyPad}
            keyFontSize={v_82ef0e.keyFont}
            allowFontScaling={false}
          />
        </View>
      </SafeAreaView>
    </View>
  );
};

const v_d81136 = v_472849.create({
  screen: {
    flex: 1,
    backgroundColor: v_1bfbd0.white,
  },
  contentScroll: {
    flex: 1,
    flexGrow: 1,
    flexShrink: 1,
    minHeight: 0,
  },
  contentScrollInner: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: v_9b1a04.large,
    paddingTop: 24,
    paddingBottom: 12,
  },
  body: {
    width: '100%',
    maxWidth: 780,
  },
  footer: {
    flexShrink: 0,
    width: '100%',
    backgroundColor: v_1bfbd0.white,
  },
  verifyBar: {
    width: '100%',
    paddingHorizontal: v_9b1a04.large,
    paddingBottom: v_9b1a04.small,
    flexShrink: 0,
  },
  resendRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: v_9b1a04.medium,
    marginBottom: v_9b1a04.large,
    gap: 8,
  },
  resendText: {
    flex: 1,
    fontSize: 14,
    fontFamily: v_843035.regular,
    color: v_1bfbd0.secondaryText,
  },
  highlightText: {
    color: v_1bfbd0.error,
    fontFamily: v_843035.semibold,
  },
  resendButton: {
    fontSize: 14,
    fontFamily: v_843035.medium,
    color: v_1bfbd0.text,
  },
});
