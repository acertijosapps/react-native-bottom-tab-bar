import type { ReactNode } from 'react';
import type { TextStyle } from 'react-native';
import { StyleSheet, Text } from 'react-native';

import Animated, { FadeIn, ZoomIn } from 'react-native-reanimated';

import { dimens } from '../../../styles';
import type {
    BottomTabBarLabelStyle,
    ResolvedBottomTabBarColors,
    ResolvedBottomTabBarLayout,
} from '../../../utils/interfaces';
import BottomTabBarIcon from './BottomTabBarIcon';

export type BottomTabBarItemProps = {
    label: string;
    icon: ReactNode;
    badge: string | null;
    badgeStyle?: TextStyle;
    colors: ResolvedBottomTabBarColors;
    isFocused: boolean;
    isLabelVisible: boolean;
    isActiveLabelVisible: boolean;
    layout: ResolvedBottomTabBarLayout;
    labelStyle?: BottomTabBarLabelStyle;
    animationDuration: number;
    labelFontFamily?: string;
    allowFontScaling?: boolean;
};

const BottomTabBarItem = ({
    label,
    icon,
    badge,
    badgeStyle,
    colors,
    isFocused,
    isLabelVisible,
    isActiveLabelVisible,
    layout,
    labelStyle,
    animationDuration,
    labelFontFamily,
    allowFontScaling,
}: BottomTabBarItemProps): React.JSX.Element => {
    const labelFont = labelFontFamily
        ? { fontFamily: labelFontFamily }
        : { fontWeight: dimens.labelFontWeight };

    const tabIcon = (
        <BottomTabBarIcon
            icon={icon}
            badge={badge}
            badgeStyle={badgeStyle}
            colors={colors}
        />
    );

    const tabLabel = isLabelVisible ? (
        <Text
            allowFontScaling={allowFontScaling}
            maxFontSizeMultiplier={dimens.labelMaxFontScale}
            numberOfLines={dimens.labelMaxLines}
            style={{
                ...styles.label,
                ...labelStyle,
                ...labelFont,
                color: isFocused ? colors.onAccent : colors.textMuted,
            }}
        >
            {label}
        </Text>
    ) : null;

    const isItemFilled = layout.activeIndicator === 'item';

    if (isFocused) {
        return (
            <Animated.View
                key="active"
                entering={ZoomIn.duration(animationDuration)}
                style={{
                    ...(isItemFilled ? styles.itemFilled : styles.itemActive),
                    gap: layout.iconLabelGap,
                    borderRadius: layout.itemActiveRadius,
                    backgroundColor: colors.accent,
                }}
            >
                {tabIcon}
                {isActiveLabelVisible ? tabLabel : null}
            </Animated.View>
        );
    }

    return (
        <Animated.View
            key="inactive"
            entering={FadeIn.duration(animationDuration)}
            style={{ ...styles.itemInactive, gap: layout.iconLabelGap }}
        >
            {tabIcon}
            {tabLabel}
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    itemActive: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: dimens.itemActivePaddingHorizontal,
        paddingVertical: dimens.itemActivePaddingVertical,
    },
    itemFilled: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    itemInactive: {
        maxWidth: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    label: {
        fontSize: dimens.labelFontSize,
    },
});

export default BottomTabBarItem;
