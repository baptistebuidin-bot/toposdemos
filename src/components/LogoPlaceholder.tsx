import { useI18n } from '../i18n';

interface LogoPlaceholderProps {
  label?: string;
  tall?: boolean;
}

export function LogoPlaceholder({ label, tall }: LogoPlaceholderProps) {
  const { t } = useI18n();
  return (
    <div className="logo-slot" style={tall ? { minHeight: '5rem' } : undefined}>
      {label ?? t.common.logoPending}
    </div>
  );
}
