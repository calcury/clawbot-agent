import { useTheme } from '../context/ThemeContext';
import { getPasswordStrength } from '../utils/passwordStrength';

const levels = {
  low: { bars: 1, color: 'bg-red-500', text: 'text-red-600 dark:text-red-400' },
  medium: { bars: 2, color: 'bg-amber-500', text: 'text-amber-700 dark:text-amber-400' },
  high: { bars: 3, color: 'bg-emerald-500', text: 'text-emerald-700 dark:text-emerald-400' },
};

export function PasswordStrength({ password }: { password: string }) {
  const { language } = useTheme();
  if (!password) return null;

  const strength = getPasswordStrength(password);
  const level = levels[strength];
  const label = language === 'zh'
    ? { low: '低', medium: '中', high: '高' }[strength]
    : { low: 'Low', medium: 'Medium', high: 'High' }[strength];

  return (
    <div className="mt-2 space-y-1" role="status" aria-live="polite" aria-atomic="true">
      <div className="flex gap-1" aria-hidden="true">
        {[1, 2, 3].map((bar) => (
          <span key={bar} className={`h-1 flex-1 rounded-full ${bar <= level.bars ? level.color : 'bg-gray-200 dark:bg-neutral-700'}`} />
        ))}
      </div>
      <p className={`text-xs font-medium ${level.text}`}>
        {language === 'zh' ? '密码安全程度：' : 'Password strength: '}{label}
      </p>
      <p className="text-xs text-gray-500 dark:text-neutral-400">
        {language === 'zh'
          ? '仅供参考，不影响提交。建议使用更长且混合大小写字母、数字和符号的密码。'
          : 'Estimate only; does not affect submission. Prefer a longer password mixing uppercase and lowercase letters, numbers, and symbols.'}
      </p>
    </div>
  );
}
