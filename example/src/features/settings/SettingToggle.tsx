import { StyleSheet, Switch, Text, View } from 'react-native';

import { usePalette } from '@/context/palette';

import { dimens } from '@/styles';

export type SettingToggleProps = {
    title: string;
    description: string;
    isEnabled: boolean;
    onValueChange: (isEnabled: boolean) => void;
};

const SettingToggle = ({
    title,
    description,
    isEnabled,
    onValueChange,
}: SettingToggleProps): React.JSX.Element => {
    const { palette } = usePalette();

    return (
        <View
            style={{
                ...styles.row,
                backgroundColor: palette.surface,
                borderColor: palette.border,
            }}
        >
            <View style={styles.texts}>
                <Text style={{ ...styles.title, color: palette.text }}>{title}</Text>
                <Text style={{ ...styles.description, color: palette.textMuted }}>
                    {description}
                </Text>
            </View>
            <Switch
                accessibilityLabel={title}
                value={isEnabled}
                trackColor={{ true: palette.accent, false: palette.border }}
                onValueChange={onValueChange}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: dimens.spacingMd,
        minHeight: dimens.minTouchTarget,
        padding: dimens.spacingMd,
        borderRadius: dimens.radiusMd,
        borderWidth: dimens.borderWidth,
    },
    texts: {
        flex: 1,
        gap: dimens.spacingXs,
    },
    title: {
        fontSize: dimens.bodyFontSize,
        fontWeight: '600',
    },
    description: {
        fontSize: dimens.captionFontSize,
    },
});

export default SettingToggle;
