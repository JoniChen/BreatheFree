/**
 * Learn more about Light and Dark modes:
 * https://docs.expo.io/guides/color-schemes/
 */
import { Text as DefaultText, View as DefaultView } from 'react-native';

import { useColorScheme } from './useColorScheme';

import Colors from '@/constants/Colors';
import { fonts } from '@/constants/Typography';

type ThemeProps = {
  lightColor?: string;
  darkColor?: string;
};

export type TextProps = ThemeProps & DefaultText['props'];
export type ViewProps = ThemeProps & DefaultView['props'];

export function useThemeColor(
  props: { light?: string; dark?: string },
  colorName: keyof typeof Colors.light & keyof typeof Colors.dark
) {
  const theme = useColorScheme();
  const colorFromProps = props[theme];

  if (colorFromProps) {
    return colorFromProps;
  } else {
    return Colors[theme][colorName];
  }
}

export function Text(props: TextProps) {
  const { style, lightColor, darkColor, ...otherProps } = props;
  const color = useThemeColor({ light: lightColor, dark: darkColor }, 'text');

  return <DefaultText style={[{ color, fontFamily: fonts.body }, style]} {...otherProps} />;
}

export function View(props: ViewProps) {
  const { style, lightColor, darkColor, ...otherProps } = props;
  const themedBackground = useThemeColor({ light: lightColor, dark: darkColor }, 'background');
  // Only paint a background when explicitly requested via lightColor/darkColor (or the
  // passed-in style). Otherwise this is a plain layout wrapper and should stay transparent —
  // defaulting to the app background here paints visible seams on any wrapper nested inside
  // a differently-toned card.
  const backgroundColor = lightColor !== undefined || darkColor !== undefined ? themedBackground : 'transparent';

  return <DefaultView style={[{ backgroundColor }, style]} {...otherProps} />;
}
