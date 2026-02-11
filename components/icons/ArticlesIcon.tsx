import { StyleSheet, View } from 'react-native';
import { Circle, Defs, Path, RadialGradient, Stop, Svg } from 'react-native-svg';

export function ArticlesIcon({isActive=false} : {isActive?: boolean}) {
    return (
        <View style={styles.iconWrapper}>
            {isActive && (
            <Svg width="40" height="40" style={StyleSheet.absoluteFill}>
                <Defs>
                <RadialGradient
                    id="grad"
                    cx="50%"
                    cy="50%"
                    rx="50%"
                    ry="50%"
                    fx="50%"
                    fy="50%"
                >
                    <Stop offset="0%" stopColor="#F4EE52" stopOpacity="0.5" />
                    <Stop offset="100%" stopColor="#F4EE52" stopOpacity="0" />
                </RadialGradient>
                </Defs>
                <Circle cx="20" cy="20" r="20" fill="url(#grad)" />
            </Svg>
            )}
            <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                {isActive ? <>
                    <Path d="M16 2H8C4.5 2 3 4 3 7V17C3 20 4.5 22 8 22H16C19.5 22 21 20 21 17V7C21 4 19.5 2 16 2ZM8 12.25H12C12.41 12.25 12.75 12.59 12.75 13C12.75 13.41 12.41 13.75 12 13.75H8C7.59 13.75 7.25 13.41 7.25 13C7.25 12.59 7.59 12.25 8 12.25ZM16 17.75H8C7.59 17.75 7.25 17.41 7.25 17C7.25 16.59 7.59 16.25 8 16.25H16C16.41 16.25 16.75 16.59 16.75 17C16.75 17.41 16.41 17.75 16 17.75ZM18.5 9.25H16.5C14.98 9.25 13.75 8.02 13.75 6.5V4.5C13.75 4.09 14.09 3.75 14.5 3.75C14.91 3.75 15.25 4.09 15.25 4.5V6.5C15.25 7.19 15.81 7.75 16.5 7.75H18.5C18.91 7.75 19.25 8.09 19.25 8.5C19.25 8.91 18.91 9.25 18.5 9.25Z" fill="#F4EE52"/>
                </> : <>
                    <Path d="M3 7C3 4 4.5 2 8 2H16C19.5 2 21 4 21 7V17C21 20 19.5 22 16 22H8C4.5 22 3 20 3 17V11.02" stroke="#A1A1A1" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                    <Path d="M14.5 4.5V6.5C14.5 7.6 15.4 8.5 16.5 8.5H18.5" stroke="#A1A1A1" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                    <Path d="M8 13H12" stroke="#A1A1A1" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                    <Path d="M8 17H16" stroke="#A1A1A1" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                </>}
            </Svg>
        </View>
    )
}

const styles = StyleSheet.create({
  iconWrapper: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  icon: {
    zIndex: 1,
  },
});
