type OptionalLayoutKey = 'barMargin' | 'barMaxWidth' | 'barHeight';

export type BottomTabBarLayout = {
    barMargin?: number;
    barWidth?: `${number}%` | number;
    barMaxWidth?: number;
    barHeight?: number;
    barPadding?: number;
    barRadius?: number;
    barBorderWidth?: number;
    itemGap?: number;
    activeIndicator?: 'icon' | 'item';
    itemActiveRadius?: number;
    iconSize?: number;
    iconLabelGap?: number;
};

export type ResolvedBottomTabBarLayout = Required<Omit<BottomTabBarLayout, OptionalLayoutKey>> &
    Pick<BottomTabBarLayout, OptionalLayoutKey>;
