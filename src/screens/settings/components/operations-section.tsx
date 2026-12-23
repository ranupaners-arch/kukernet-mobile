import { View } from 'react-native';

import { GlobeIcon, KeyRoundIcon, ShieldIcon } from 'lucide-react-native';

import { SettingsLinkRow } from './settings-link-row';
import { SettingsSectionLabel } from './settings-section-label';

type OperationsSectionProps = {
  hasOwnerAccess: boolean;
};

export function OperationsSection({ hasOwnerAccess }: OperationsSectionProps) {
  return (
    <View className="gap-2">
      <SettingsSectionLabel label="Operasional" />
      {hasOwnerAccess ? (
        <SettingsLinkRow href="/(app)/web-servers" icon={GlobeIcon} label="Server" />
      ) : null}
      <SettingsLinkRow href="/(app)/kuker" icon={KeyRoundIcon} label="KukerKey & KukerHub" />
      <SettingsLinkRow href="/(app)/requests" icon={ShieldIcon} label="Aktivitas" />
    </View>
  );
}
