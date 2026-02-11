import { useThemeColor } from '@/hooks/useThemeColor';
import { StyleSheet, Text, type TextProps } from 'react-native';

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  type?: 'default' | 'title' | 'defaultSemiBold' | 'btnText' | 'link';
};

export function ThemedText({
  style,
  lightColor,
  type = 'default',
  ...rest
}: ThemedTextProps) {
  const color = useThemeColor('text');

  return (
    <Text
      style={[
        { color },
        type === 'default' ? styles.default : undefined,
        type === 'title' ? styles.title : undefined,
        type === 'defaultSemiBold' ? styles.defaultSemiBold : undefined,
        type === 'btnText' ? styles.btnText : undefined,
        type === 'link' ? styles.link : undefined,
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  default: {
    fontSize: 14,
    lineHeight: 14,
    fontWeight: 400,
    fontFamily: 'AfacadRegular'
  },
  defaultSemiBold: {
    fontSize: 16,
    lineHeight: 18,
    fontWeight: 600,
    fontFamily: 'AfacadSemiBold'
  },
  title: {
    fontSize: 24,
    lineHeight: 26,
    fontWeight: 500,
    fontFamily: 'AfacadMedium'
  },
  btnText: {
    fontSize: 16,
    lineHeight: 21,
    fontWeight: 600,
    fontFamily: 'AfacadSemiBold'
  },
  link: {
    lineHeight: 30,
    fontSize: 16,
    color: '#0a7ea4',
  },
});
