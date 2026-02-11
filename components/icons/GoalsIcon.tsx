import { StyleSheet, View } from 'react-native';
import { Circle, Defs, Path, RadialGradient, Stop, Svg } from 'react-native-svg';

export function GoalsIcon({isActive=false} : {isActive?: boolean}) {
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
            
            <Svg width="25" height="24" viewBox="0 0 25 24" fill="none" style={styles.icon}>
                {isActive ? <>
                    <Path d="M12.6666 15C16.3945 15 19.4166 12.0899 19.4166 8.5C19.4166 4.91015 16.3945 2 12.6666 2C8.9387 2 5.91663 4.91015 5.91663 8.5C5.91663 12.0899 8.9387 15 12.6666 15Z" fill="#F4EE52"/>
                    <Path d="M16.4566 15.6101C16.7866 15.4401 17.1666 15.6901 17.1666 16.0601V20.9101C17.1666 21.8101 16.5366 22.2501 15.7566 21.8801L13.0766 20.6101C12.8466 20.5101 12.4866 20.5101 12.2566 20.6101L9.57663 21.8801C8.79663 22.2401 8.16663 21.8001 8.16663 20.9001L8.18663 16.0601C8.18663 15.6901 8.57663 15.4501 8.89663 15.6101C10.0266 16.1801 11.3066 16.5001 12.6666 16.5001C14.0266 16.5001 15.3166 16.1801 16.4566 15.6101Z" fill="#F4EE52"/>
                </> : <>
                    <Path d="M17.1667 3.66C18.5467 4.85 19.4167 6.58 19.4167 8.5C19.4167 12.09 16.3967 15 12.6667 15C8.93667 15 5.91667 12.09 5.91667 8.5C5.91667 4.91 8.93667 2 12.6667 2" stroke="#A1A1A1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <Path d="M8.18666 13.52L8.17668 20.9C8.17668 21.8 8.80669 22.24 9.58669 21.87L12.2667 20.6C12.4867 20.49 12.8567 20.49 13.0767 20.6L15.7667 21.87C16.5367 22.23 17.1767 21.8 17.1767 20.9V13.34" stroke="#A1A1A1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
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
