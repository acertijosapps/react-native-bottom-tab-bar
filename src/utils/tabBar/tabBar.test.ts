import { defaultColors } from '../../styles';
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
} from './tabBar';

const renderNothing = (): null => null;

describe('resolveTabLabel', () => {
    it.each([
        [{ tabBarLabel: 'Insumos', title: 'Inventario' }, 'SuppliesTab', 'Insumos'],
        [{ title: 'Recetas' }, 'RecipesTab', 'Recetas'],
        [{}, 'HomeTab', 'HomeTab'],
        [{ tabBarLabel: renderNothing, title: 'Inicio' }, 'HomeTab', 'Inicio'],
        [{ tabBarLabel: renderNothing }, 'HomeTab', 'HomeTab'],
        [{ tabBarLabel: '', title: 'Inicio' }, 'HomeTab', ''],
    ])('resolves %o on route %s to %s', (options, routeName, expected) => {
        const label = resolveTabLabel(options, routeName);

        expect(label).toBe(expected);
    });
});

describe('shouldNavigateOnPress', () => {
    it.each([
        [false, false, true],
        [true, false, false],
        [false, true, false],
        [true, true, false],
    ])(
        'isFocused=%s isDefaultPrevented=%s returns %s',
        (isFocused, isDefaultPrevented, expected) => {
            const result = shouldNavigateOnPress(isFocused, isDefaultPrevented);

            expect(result).toBe(expected);
        },
    );
});

describe('resolveRepeatedPressBehavior', () => {
    it.each([
        [false, {}, { scrollToTop: false, popToTop: false }],
        [true, {}, { scrollToTop: true, popToTop: true }],
        [
            true,
            { tabBarRepeatedPressBehavior: { scrollToTop: false } },
            { scrollToTop: false, popToTop: true },
        ],
        [
            true,
            { tabBarRepeatedPressBehavior: { popToTop: false } },
            { scrollToTop: true, popToTop: false },
        ],
        [
            false,
            { tabBarRepeatedPressBehavior: { scrollToTop: true, popToTop: true } },
            { scrollToTop: false, popToTop: false },
        ],
    ])('isFocused=%s with %o returns %o', (isFocused, options, expected) => {
        const behavior = resolveRepeatedPressBehavior(isFocused, options);

        expect(behavior).toEqual(expected);
    });
});

describe('mergeColors', () => {
    it('returns the default palette when there are no overrides', () => {
        const colors = mergeColors();

        expect(colors).toEqual(defaultColors);
    });

    it('overrides only the provided keys', () => {
        const colors = mergeColors({ accent: '#4F7A57', onAccent: '#F2F6EC' });

        expect(colors).toEqual({ ...defaultColors, accent: '#4F7A57', onAccent: '#F2F6EC' });
    });

    it('does not mutate the default palette', () => {
        const snapshot = { ...defaultColors };

        mergeColors({ surface: '#35423D' });

        expect(defaultColors).toEqual(snapshot);
    });
});

describe('resolveLayout', () => {
    const defaultLayout = {
        barWidth: '96%',
        barPadding: 2.5,
        barRadius: 18,
        barBorderWidth: 1,
        itemGap: 0,
        activeIndicator: 'icon',
        itemActiveRadius: 12,
        iconSize: 22,
        iconLabelGap: 2,
    };

    it('returns the 1.1.0 geometry without overrides', () => {
        const layout = resolveLayout();

        expect(layout).toEqual(defaultLayout);
    });

    it('keeps the defaults for the keys that are not overridden', () => {
        const layout = resolveLayout({ barMargin: 16, barHeight: 64, activeIndicator: 'item' });

        expect(layout).toEqual({
            ...defaultLayout,
            barMargin: 16,
            barHeight: 64,
            activeIndicator: 'item',
        });
    });
});

describe('resolveShadow', () => {
    it('returns the 1.1.0 shadow without overrides', () => {
        const shadow = resolveShadow();

        expect(shadow).toEqual({ offsetX: 0, offsetY: 6, radius: 12, opacity: 0.12, elevation: 9 });
    });

    it('only changes the overridden keys', () => {
        const shadow = resolveShadow({ opacity: 0.5 });

        expect(shadow).toEqual({ offsetX: 0, offsetY: 6, radius: 12, opacity: 0.5, elevation: 9 });
    });
});

describe('resolveBottomPadding', () => {
    it.each([
        [{ insetBottom: 34, isFloating: false }, 34],
        [{ insetBottom: 0, barMargin: 16, isFloating: false }, 0],
        [{ insetBottom: 0, barMargin: 16, isFloating: true }, 16],
        [{ insetBottom: 34, barMargin: 16, isFloating: true }, 34],
        [{ insetBottom: 24, isFloating: true }, 24],
    ])('resolves %o to %s', (input, expected) => {
        const padding = resolveBottomPadding(input);

        expect(padding).toBe(expected);
    });
});

describe('isStyleHidden', () => {
    it.each([
        ['undefined style', undefined, false],
        ['display none', { display: 'none' as const }, true],
        ['display flex', { display: 'flex' as const }, false],
        ['display none inside an array', [{ height: 10 }, { display: 'none' as const }], true],
        [
            'later display overrides none',
            [{ display: 'none' as const }, { display: 'flex' as const }],
            false,
        ],
    ])('%s', (_, style, expected) => {
        expect(isStyleHidden(style)).toBe(expected);
    });
});

describe('isNodeEmpty', () => {
    it.each([
        ['null', null, true],
        ['undefined', undefined, true],
        ['false', false, true],
        ['empty string', '', false],
        ['zero', 0, false],
        ['text', 'Inicio', false],
    ])('%s', (_, node, expected) => {
        expect(isNodeEmpty(node)).toBe(expected);
    });
});

describe('shouldShowLabel', () => {
    it.each([
        [{}, true],
        [{ tabBarShowLabel: true }, true],
        [{ tabBarShowLabel: false }, false],
        [{ tabBarLabelVisibilityMode: 'labeled' as const }, true],
        [{ tabBarLabelVisibilityMode: 'auto' as const }, true],
        [{ tabBarLabelVisibilityMode: 'unlabeled' as const }, false],
    ])('%o returns %s', (options, expected) => {
        expect(shouldShowLabel(options)).toBe(expected);
    });
});

describe('isTabBarStyleHidden', () => {
    it.each([
        [{ tabBarStyle: { display: 'none' as const } }, true],
        [{ tabBarStyle: { height: 80 } }, false],
        [{}, false],
    ])('resolves %o to %s', (options, expected) => {
        const isHidden = isTabBarStyleHidden(options);

        expect(isHidden).toBe(expected);
    });
});

describe('shouldHideTabBar', () => {
    it.each([
        ['visible by default', {}, false, false],
        [
            'hidden by tabBarStyle display none',
            { tabBarStyle: { display: 'none' as const } },
            false,
            true,
        ],
        ['keyboard open without hide option', {}, true, false],
        ['keyboard open with hide option', { tabBarHideOnKeyboard: true }, true, true],
        ['keyboard closed with hide option', { tabBarHideOnKeyboard: true }, false, false],
    ])('%s', (_, options, isKeyboardShown, expected) => {
        expect(shouldHideTabBar(options, isKeyboardShown)).toBe(expected);
    });
});

describe('resolveBadgeText', () => {
    it.each([
        [undefined, null],
        [3, '3'],
        [0, '0'],
        ['99+', '99+'],
        ['', ''],
    ])('%p returns %p', (badge, expected) => {
        expect(resolveBadgeText(badge)).toBe(expected);
    });
});
