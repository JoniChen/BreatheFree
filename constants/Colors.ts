// Serene Breath: adopted from the "BreatheFree" design system generated in
// Stitch for this app — calm, sanctuary-like recovery support rather than a
// clinical tracker. Light values are Stitch's own MD3 tokens (verbatim from
// the generated Tailwind config); dark values are derived from the
// fixed/inverse tokens Stitch generated alongside them, since Stitch only
// produced a light theme.

export default {
  light: {
    background: '#F0FCF9',
    card: '#FFFFFF', // surface-container-lowest
    card2: '#EAF6F3', // surface-container-low
    card3: '#E5F0ED', // surface-container
    cardHigh: '#DFEBE8', // surface-container-high
    border: '#BEC9C6', // outline-variant
    outline: '#6F7977',
    text: '#131D1C',
    muted: '#3F4947',

    primary: '#02645C',
    onPrimary: '#FFFFFF',
    primaryContainer: '#2D7D75',
    onPrimaryContainer: '#D7FFF8',
    primarySoft: 'rgba(2, 100, 92, 0.12)',

    secondary: '#35675F',
    onSecondary: '#FFFFFF',
    secondaryContainer: '#B8EDE3',
    onSecondaryContainer: '#3B6D65',
    secondarySoft: '#B8EDE3',

    tertiary: '#545A59',
    onTertiary: '#FFFFFF',
    tertiaryContainer: '#6D7272',
    onTertiaryContainer: '#F3F8F7',

    danger: '#BA1A1A',
    onDanger: '#FFFFFF',
    dangerContainer: '#FFDAD6',
    onDangerContainer: '#93000A',
    dangerSoft: '#FFDAD6',

    tint: '#02645C',
    tabIconDefault: '#8CA39D',
    tabIconSelected: '#02645C',
  },
  dark: {
    background: '#0D1614',
    card: '#1B2622',
    card2: '#16211E',
    card3: '#1E2A26',
    cardHigh: '#243530',
    border: '#3A4A45',
    outline: '#8CA39D',
    text: '#E8F3F0',
    muted: '#A9BEB8',

    primary: '#88D4CB',
    onPrimary: '#00201D',
    primaryContainer: '#1C3B36',
    onPrimaryContainer: '#A4F1E7',
    primarySoft: 'rgba(136, 212, 203, 0.14)',

    secondary: '#9DD1C7',
    onSecondary: '#00201D',
    secondaryContainer: '#22403A',
    onSecondaryContainer: '#B8EDE3',
    secondarySoft: 'rgba(157, 209, 199, 0.16)',

    tertiary: '#C2C7C7',
    onTertiary: '#171D1C',
    tertiaryContainer: '#3A3F3E',
    onTertiaryContainer: '#DEE3E3',

    danger: '#FFB4AB',
    onDanger: '#4A0002',
    dangerContainer: '#93000A',
    onDangerContainer: '#FFDAD6',
    dangerSoft: '#93000A',

    tint: '#88D4CB',
    tabIconDefault: '#4E625C',
    tabIconSelected: '#88D4CB',
  },
};
