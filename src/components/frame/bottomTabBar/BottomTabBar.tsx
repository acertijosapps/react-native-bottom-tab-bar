import { Fragment, useContext, useEffect, useMemo } from 'react';
import type { LayoutChangeEvent } from 'react-native';
import { StyleSheet, View } from 'react-native';

import type {
    BottomTabBarButtonProps,
    BottomTabBarProps as NavigationBottomTabBarProps,
} from '@react-navigation/bottom-tabs';
import { BottomTabBarHeightCallbackContext } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useIsKeyboardShown } from '../../../hooks/useIsKeyboardShown';
import { clearHiddenRouteKeys, setHiddenRouteKeys } from '../../../store/hiddenTabs';
import { dimens } from '../../../styles';
import type {
    BottomTabBarColors,
    BottomTabBarLabelStyle,
    BottomTabBarLayout,
    BottomTabBarShadow,
} from '../../../utils/interfaces';
import {
    isNodeEmpty,
    isStyleHidden,
    isTabBarStyleHidden,
    mergeColors,
    resolveBadgeText,
    resolveBottomPadding,
    resolveLayout,
    resolveRepeatedPressBehavior,
    resolveShadow,
    resolveTabLabel,
    shouldHideTabBar,
    shouldNavigateOnPress,
    shouldShowLabel,
} from '../../../utils/tabBar';
import BottomTabBarButton from './BottomTabBarButton';
import BottomTabBarItem from './BottomTabBarItem';

export type BottomTabBarProps = NavigationBottomTabBarProps & {
    colors?: Partial<BottomTabBarColors>;
    labelFontFamily?: string;
    animationDuration?: number;
    isActiveLabelVisible?: boolean;
    isFloating?: boolean;
    layout?: BottomTabBarLayout;
    labelStyle?: BottomTabBarLabelStyle;
    shadow?: BottomTabBarShadow;
};

const BottomTabBar = ({
    state,
    descriptors,
    navigation,
    colors,
    labelFontFamily,
    animationDuration = dimens.selectAnimationMs,
    isActiveLabelVisible = false,
    isFloating = false,
    layout,
    labelStyle,
    shadow,
}: BottomTabBarProps): React.JSX.Element | null => {
    const insets = useSafeAreaInsets();
    const isKeyboardShown = useIsKeyboardShown();
    const onHeightChange = useContext(BottomTabBarHeightCallbackContext);

    const palette = useMemo(() => mergeColors(colors), [colors]);
    const barLayout = useMemo(() => resolveLayout(layout), [layout]);
    const barShadow = useMemo(() => resolveShadow(shadow), [shadow]);

    const focusedOptions = descriptors[state.routes[state.index].key].options;
    const isItemFilled = barLayout.activeIndicator === 'item';
    const isBarStyleHidden = isTabBarStyleHidden(focusedOptions);
    const isHidden = shouldHideTabBar(focusedOptions, isKeyboardShown);

    const tabs = state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;
        const color = isFocused ? palette.onAccent : palette.textMuted;
        const label = resolveTabLabel(options, route.name);
        const badge = resolveBadgeText(options.tabBarBadge);
        const icon = options.tabBarIcon?.({
            focused: isFocused,
            color,
            size: barLayout.iconSize,
        });

        if (isStyleHidden(options.tabBarItemStyle)) {
            return { routeKey: route.key, button: null };
        }

        const handlePress = () => {
            const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
                data: { behavior: resolveRepeatedPressBehavior(isFocused, options) },
            });

            if (shouldNavigateOnPress(isFocused, event.defaultPrevented)) {
                navigation.navigate(route.name, route.params);
            }
        };

        const handleLongPress = () => {
            navigation.emit({ type: 'tabLongPress', target: route.key });
        };

        const buttonProps: BottomTabBarButtonProps = {
            accessibilityRole: 'tab',
            accessibilityState: { selected: isFocused },
            accessibilityLabel: options.tabBarAccessibilityLabel ?? label,
            accessibilityValue: badge === null ? undefined : { text: badge },
            testID: options.tabBarButtonTestID,
            style: isItemFilled ? styles.itemStretched : styles.item,
            onPress: handlePress,
            onLongPress: handleLongPress,
            children: (
                <BottomTabBarItem
                    label={label}
                    icon={icon}
                    badge={badge}
                    badgeStyle={StyleSheet.flatten(options.tabBarBadgeStyle)}
                    colors={palette}
                    isFocused={isFocused}
                    isLabelVisible={shouldShowLabel(options)}
                    isActiveLabelVisible={isActiveLabelVisible}
                    layout={barLayout}
                    labelStyle={labelStyle}
                    animationDuration={animationDuration}
                    labelFontFamily={labelFontFamily}
                    allowFontScaling={options.tabBarAllowFontScaling}
                />
            ),
        };

        const button = options.tabBarButton ? (
            options.tabBarButton(buttonProps)
        ) : (
            <BottomTabBarButton {...buttonProps} />
        );

        return { routeKey: route.key, button };
    });

    const hiddenRouteKeys = tabs
        .filter((tab) => isNodeEmpty(tab.button))
        .map((tab) => tab.routeKey);

    useEffect(() => {
        setHiddenRouteKeys(state.key, hiddenRouteKeys);
    }, [state.key, hiddenRouteKeys]);

    useEffect(() => () => clearHiddenRouteKeys(state.key), [state.key]);

    useEffect(() => {
        if (isBarStyleHidden) {
            onHeightChange?.(0);
        }
    }, [isBarStyleHidden, onHeightChange]);

    const handleLayout = (event: LayoutChangeEvent) => {
        onHeightChange?.(event.nativeEvent.layout.height);
    };

    if (isHidden) {
        return null;
    }

    const { barMargin } = barLayout;
    const barWidth = barMargin === undefined ? barLayout.barWidth : '100%';

    return (
        <View
            pointerEvents={isFloating ? 'box-none' : 'auto'}
            style={{
                ...styles.container,
                ...(isFloating ? styles.floating : { backgroundColor: palette.background }),
                paddingBottom: resolveBottomPadding({
                    insetBottom: insets.bottom,
                    barMargin,
                    isFloating,
                }),
                paddingLeft: insets.left + (barMargin ?? 0),
                paddingRight: insets.right + (barMargin ?? 0),
            }}
            onLayout={handleLayout}
        >
            <View
                accessibilityRole="tablist"
                style={{
                    ...styles.bar,
                    ...(isItemFilled ? styles.barStretched : styles.barCentered),
                    gap: barLayout.itemGap,
                    width: barWidth,
                    maxWidth: barLayout.barMaxWidth,
                    minHeight: barLayout.barHeight,
                    padding: barLayout.barPadding,
                    borderRadius: barLayout.barRadius,
                    borderWidth: barLayout.barBorderWidth,
                    borderColor: palette.border,
                    backgroundColor: palette.surface,
                    shadowColor: palette.shadow,
                    shadowOpacity: barShadow.opacity,
                    shadowRadius: barShadow.radius,
                    shadowOffset: { width: barShadow.offsetX, height: barShadow.offsetY },
                    elevation: barShadow.elevation,
                }}
            >
                {tabs.map((tab) => (
                    <Fragment key={tab.routeKey}>{tab.button}</Fragment>
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
    },
    floating: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
    },
    bar: {
        flexDirection: 'row',
    },
    barCentered: {
        alignItems: 'center',
    },
    barStretched: {
        alignItems: 'stretch',
    },
    item: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: dimens.itemPaddingVertical,
    },
    itemStretched: {
        flex: 1,
        alignItems: 'stretch',
        justifyContent: 'center',
    },
});

export default BottomTabBar;
