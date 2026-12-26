import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native';

import type { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs';

import { defaultColors, dimens } from '../../styles';
import type {
    BottomTabBarColors,
    BottomTabBarLayout,
    BottomTabBarShadow,
    ResolvedBottomTabBarColors,
    ResolvedBottomTabBarLayout,
    ResolvedBottomTabBarShadow,
} from '../interfaces';

type TabLabelOptions = Pick<BottomTabNavigationOptions, 'title' | 'tabBarLabel'>;

type RepeatedPressOptions = Pick<BottomTabNavigationOptions, 'tabBarRepeatedPressBehavior'>;

type LabelVisibilityOptions = Pick<
    BottomTabNavigationOptions,
    'tabBarShowLabel' | 'tabBarLabelVisibilityMode'
>;

type TabBarVisibilityOptions = Pick<
    BottomTabNavigationOptions,
    'tabBarStyle' | 'tabBarHideOnKeyboard'
>;

type BottomPaddingInput = {
    insetBottom: number;
    barMargin?: number;
    isFloating: boolean;
};

export type RepeatedPressBehavior = {
    scrollToTop: boolean;
    popToTop: boolean;
};

export const resolveTabLabel = (options: TabLabelOptions, routeName: string): string => {
    if (typeof options.tabBarLabel === 'string') {
        return options.tabBarLabel;
    }

    if (typeof options.title === 'string') {
        return options.title;
    }

    return routeName;
};

export const shouldNavigateOnPress = (isFocused: boolean, isDefaultPrevented: boolean): boolean =>
    !isFocused && !isDefaultPrevented;

export const resolveRepeatedPressBehavior = (
    isFocused: boolean,
    options: RepeatedPressOptions,
): RepeatedPressBehavior => ({
    scrollToTop: isFocused && options.tabBarRepeatedPressBehavior?.scrollToTop !== false,
    popToTop: isFocused && options.tabBarRepeatedPressBehavior?.popToTop !== false,
});

export const mergeColors = (
    overrides?: Partial<BottomTabBarColors>,
): ResolvedBottomTabBarColors => ({
    ...defaultColors,
    ...overrides,
});

export const resolveLayout = (overrides?: BottomTabBarLayout): ResolvedBottomTabBarLayout => ({
    barWidth: dimens.barWidth,
    barPadding: dimens.barPadding,
    barRadius: dimens.barRadius,
    barBorderWidth: dimens.barBorderWidth,
    itemGap: dimens.itemGap,
    activeIndicator: 'icon',
    itemActiveRadius: dimens.itemActiveRadius,
    iconSize: dimens.iconSize,
    iconLabelGap: dimens.iconLabelGap,
    ...overrides,
});

export const resolveShadow = (overrides?: BottomTabBarShadow): ResolvedBottomTabBarShadow => ({
    offsetX: dimens.shadowOffsetWidth,
    offsetY: dimens.shadowOffsetHeight,
    radius: dimens.shadowRadius,
    opacity: dimens.shadowOpacity,
    elevation: dimens.elevation,
    ...overrides,
});

export const resolveBottomPadding = ({
    insetBottom,
    barMargin = 0,
    isFloating,
}: BottomPaddingInput): number => (isFloating ? Math.max(insetBottom, barMargin) : insetBottom);

export const isStyleHidden = (style: StyleProp<ViewStyle>): boolean =>
    StyleSheet.flatten(style)?.display === 'none';

export const isNodeEmpty = (node: ReactNode): boolean =>
    node === null || node === undefined || typeof node === 'boolean';

export const shouldShowLabel = (options: LabelVisibilityOptions): boolean =>
    options.tabBarShowLabel !== false && options.tabBarLabelVisibilityMode !== 'unlabeled';

export const isTabBarStyleHidden = (
    options: Pick<BottomTabNavigationOptions, 'tabBarStyle'>,
): boolean => isStyleHidden(options.tabBarStyle as StyleProp<ViewStyle>);

export const shouldHideTabBar = (
    options: TabBarVisibilityOptions,
    isKeyboardShown: boolean,
): boolean =>
    isTabBarStyleHidden(options) || (options.tabBarHideOnKeyboard === true && isKeyboardShown);

export const resolveBadgeText = (badge?: number | string): string | null =>
    badge === undefined ? null : String(badge);
