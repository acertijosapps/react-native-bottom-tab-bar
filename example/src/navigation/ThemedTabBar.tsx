import { useFloatingBar } from '@/context/floatingBar';
import { usePalette } from '@/context/palette';

import { BottomTabBar } from '@acertijosapps/react-native-bottom-tab-bar';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';

import { floatingBarLabelStyle, floatingBarLayout, floatingBarShadow } from './floatingBarStyle';

const ThemedTabBar = (props: BottomTabBarProps): React.JSX.Element => {
    const { palette } = usePalette();
    const { isFloatingBar } = useFloatingBar();

    if (isFloatingBar) {
        return (
            <BottomTabBar
                {...props}
                isActiveLabelVisible
                isFloating
                colors={palette}
                layout={floatingBarLayout}
                labelStyle={floatingBarLabelStyle}
                shadow={floatingBarShadow}
            />
        );
    }

    return (
        <BottomTabBar
            {...props}
            colors={palette}
        />
    );
};

export default ThemedTabBar;
