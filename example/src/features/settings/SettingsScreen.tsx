import { ScreenContainer } from '@/components/frame/screenContainer';

import { useFloatingBar } from '@/context/floatingBar';
import type { PaletteName } from '@/context/palette';
import { PALETTE_NAMES, palettes, usePalette } from '@/context/palette';
import { useSwipe } from '@/context/swipe';

import NoteInput from './NoteInput';
import PaletteOption from './PaletteOption';
import SettingToggle from './SettingToggle';

const PALETTE_LABELS: Record<PaletteName, string> = {
    terracotta: 'Terracota',
    sage: 'Salvia',
    night: 'Noche',
};

const SettingsScreen = (): React.JSX.Element => {
    const { paletteName, setPaletteName } = usePalette();
    const { isSwipeEnabled, setIsSwipeEnabled } = useSwipe();
    const { isFloatingBar, setIsFloatingBar } = useFloatingBar();

    return (
        <ScreenContainer
            title="Ajustes"
            subtitle="La barra recibe la paleta por la prop colors; cámbiala y mira cómo se actualiza."
        >
            <SettingToggle
                title="Swipe entre tabs"
                description="Prop isSwipeEnabled de SwipeableTabScreen (desactivada por default)."
                isEnabled={isSwipeEnabled}
                onValueChange={setIsSwipeEnabled}
            />
            <SettingToggle
                title="Barra flotante"
                description="Props isFloating, isActiveLabelVisible, layout, labelStyle y shadow."
                isEnabled={isFloatingBar}
                onValueChange={setIsFloatingBar}
            />
            {PALETTE_NAMES.map((name) => (
                <PaletteOption
                    key={name}
                    label={PALETTE_LABELS[name]}
                    swatch={palettes[name]}
                    isSelected={name === paletteName}
                    onPress={() => setPaletteName(name)}
                />
            ))}
            <NoteInput />
        </ScreenContainer>
    );
};

export default SettingsScreen;
