import type {
    BottomTabBarLabelStyle,
    BottomTabBarLayout,
    BottomTabBarShadow,
} from '@acertijosapps/react-native-bottom-tab-bar';

export const floatingBarLayout: BottomTabBarLayout = {
    barMargin: 16,
    barMaxWidth: 520,
    barHeight: 64,
    barPadding: 8,
    barRadius: 18,
    barBorderWidth: 0,
    itemGap: 4,
    activeIndicator: 'item',
    itemActiveRadius: 12,
    iconSize: 24,
    iconLabelGap: 2,
};

export const floatingBarLabelStyle: BottomTabBarLabelStyle = {
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.4,
};

export const floatingBarShadow: BottomTabBarShadow = {
    offsetY: 8,
    radius: 12,
    opacity: 0.16,
    elevation: 12,
};
