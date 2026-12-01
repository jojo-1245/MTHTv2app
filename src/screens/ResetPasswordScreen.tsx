import v_a3453e, { v_5ab095 } from 'bapkr';
import {
  v_122070,
  v_472849,
  v_19b633,
  v_4623af,
  v_3094a2,
} from 'rcmrninabrnb';
import type { v_432191 } from 'xpfgrcdafpntkgxfmgxpxnedjkvmtc';
import { v_1bfbd0, v_843035, v_9b1a04 } from '../constants';
import { v_729608, v_e2ca42, v_cb41de, v_8e2768 } from '../components';
import type { v_8ad91b } from '../navigation';
import { v_7e714c } from '../services/signupApi';

import { v_772971 } from 'jmpfvteuuztnp';

type Props = v_432191<v_8ad91b, 'ResetPassword'>;

const v_64964e = /^(?=.*[a-zA-Z])(?=.*\d).{8,128}$/;

const ResetPasswordScreen: v_a3453e.FC<Props> = ({ navigation: v_c65f5d, route: v_c7daf6 }) => {
  const { t: v_8d41d7 } = v_772971();
  const { email: v_e0c7e8, code: v_c99bd2 } = v_c7daf6.params;
  const [v_adc076, v_52b279] = v_5ab095('');
  const [v_0b3ebe, v_241a35] = v_5ab095('');
  const [v_fd8548, v_1cf99d] = v_5ab095(false);
  const [v_d4afb1, v_4af2c0] = v_5ab095(false);
  const [v_683210, v_34a50a] = v_5ab095(false);
  const [v_3a2ef3, v_e50001] = v_5ab095(false);
  const [v_a81988, v_838e1b] = v_5ab095('');

  const v_064327 = v_8d41d7('signup.password_rule');

  const v_889fad = (v_a8cd21) => {
    v_838e1b(v_a8cd21);
    v_e50001(true);
  };

  const v_1743a3 = (): string | null => {
    if (!v_fd8548 || v_adc076.length === 0) return null;
    if (v_64964e.test(v_adc076)) return null;
    const v_9de4ac = [];
    if (v_adc076.length < 8) v_9de4ac.push(v_8d41d7('signup.error_password_length_min'));
    else if (v_adc076.length > 128) v_9de4ac.push(v_8d41d7('signup.error_password_length_max'));
    if (!/[a-zA-Z]/.test(v_adc076)) v_9de4ac.push(v_8d41d7('signup.error_password_letter'));
    if (!/\d/.test(v_adc076)) v_9de4ac.push(v_8d41d7('signup.error_password_digit'));
    return v_9de4ac.length
      ? v_8d41d7('signup.error_password_requirement', { errors: v_9de4ac.join(', ') })
      : null;
  };

  const v_f1ed74 = (): string | null => {
    if (!v_d4afb1 || v_0b3ebe.length === 0) return null;
    if (v_adc076 === v_0b3ebe) return null;
    return v_8d41d7('signup.error_password_mismatch');
  };

  const v_e8fd53 = v_1743a3();
  const v_b2e1d6 = v_f1ed74();

  const v_91ce88 = (v_479f05) => {
    const v_badeaf = (v_479f05 || '').trim();
    if (!v_badeaf) return v_8d41d7('reset_password.failed');
    const v_048d1d = v_badeaf.toUpperCase();
    if (v_048d1d === 'INVALID' || v_048d1d.includes('INVALID')) {
      return v_8d41d7('reset_password.code_invalid', {
        defaultValue: '인증 코드가 올바르지 않거나 만료되었습니다. 처음부터 다시 시도해 주세요.',
      });
    }
    if (v_048d1d === 'EXPIRED' || v_048d1d.includes('EXPIRED')) {
      return v_8d41d7('reset_password.code_expired', {
        defaultValue: '인증 코드가 만료되었습니다. 처음부터 다시 시도해 주세요.',
      });
    }
    if (v_048d1d === 'USED' || v_048d1d.includes('USED') || v_048d1d.includes('ALREADY')) {
      return v_8d41d7('reset_password.code_used', {
        defaultValue: '이미 사용된 인증 코드입니다. 처음부터 다시 시도해 주세요.',
      });
    }
    return v_badeaf;
  };

  const v_57c91b = (v_3b402b) => {
    v_52b279(v_3b402b);
    if (!v_fd8548) v_1cf99d(true);
  };

  const v_4f77b5 = (v_3b402b) => {
    v_241a35(v_3b402b);
    if (!v_d4afb1) v_4af2c0(true);
  };

  const v_51e7d1 = async () => {
    v_1cf99d(true);
    v_4af2c0(true);

    if (!v_64964e.test(v_adc076)) {
      v_889fad(v_064327);
      return;
    }
    if (v_adc076 !== v_0b3ebe) {
      v_889fad(v_8d41d7('reset_password.mismatch'));
      return;
    }

    v_34a50a(true);
    try {
      await v_7e714c({ email: v_e0c7e8, code: v_c99bd2, new_password: v_adc076 });
      v_c65f5d.navigate('PasswordChanged');
    } catch (v_5e9bfe) {
      v_889fad(v_91ce88(v_5e9bfe?.message));
    } finally {
      v_34a50a(false);
    }
  };

  return (
    <View style={v_d81136.screen}>
      <Header
        title={v_8d41d7('reset_password.title')}
        subtitle=""
        showBackButton
        onBackPress={() => v_c65f5d.goBack()}
      />
      <ScrollView
        contentContainerStyle={v_d81136.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={v_d81136.form}>
          <View>
            <PasswordField
              testID="reset-password-new"
              label={v_8d41d7('reset_password.new_pwd_label')}
              placeholder={v_8d41d7('reset_password.new_pwd_placeholder')}
              value={v_adc076}
              onChangeText={v_57c91b}
              autoCapitalize="none"
            />
            {v_e8fd53 ? (
              <Text style={v_d81136.errorText}>{v_e8fd53}</Text>
            ) : (
              <Text style={v_d81136.hintText}>{v_064327}</Text>
            )}
          </View>
          <View>
            <PasswordField
              testID="reset-password-confirm"
              label={v_8d41d7('reset_password.confirm_pwd_label')}
              placeholder={v_8d41d7('reset_password.confirm_pwd_placeholder')}
              value={v_0b3ebe}
              onChangeText={v_4f77b5}
              autoCapitalize="none"
            />
            {v_b2e1d6 ? <Text style={v_d81136.errorText}>{v_b2e1d6}</Text> : null}
          </View>
          <PrimaryButton
            testID="reset-password-submit"
            title={v_8d41d7('reset_password.btn_title')}
            onPress={v_51e7d1}
            disabled={v_683210}
          />
          <View style={v_d81136.footerRow}>
            <Text style={v_d81136.footerText}>{v_8d41d7('reset_password.footer_text')}</Text>
            <TouchableOpacity onPress={() => v_c65f5d.navigate('Login')}>
              <Text style={v_d81136.footerLink}>{v_8d41d7('common.login')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <AlertModal
        visible={v_3a2ef3}
        title={v_8d41d7('common.error')}
        message={v_a81988}
        onConfirm={() => v_e50001(false)}
      />
    </View>
  );
};

const v_d81136 = v_472849.create({
  screen: {
    flex: 1,
    backgroundColor: v_1bfbd0.white,
  },
  content: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: v_9b1a04.large,
    paddingVertical: 32,
  },
  form: {
    width: '100%',
    maxWidth: 780,
    gap: v_9b1a04.large,
  },
  hintText: {
    marginTop: 6,
    fontSize: 12,
    fontFamily: v_843035.regular,
    color: v_1bfbd0.secondaryText,
  },
  errorText: {
    marginTop: 6,
    fontSize: 12,
    fontFamily: v_843035.medium,
    color: v_1bfbd0.error,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  footerText: {
    fontSize: 13,
    fontFamily: v_843035.regular,
    color: v_1bfbd0.secondaryText,
  },
  footerLink: {
    fontSize: 13,
    fontFamily: v_843035.semibold,
    color: v_1bfbd0.text,
  },
});

export default v_db1cc4;
