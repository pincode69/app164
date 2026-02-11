import { StyleSheet, View } from 'react-native';
import { Circle, Defs, Path, RadialGradient, Stop, Svg } from 'react-native-svg';

export function ListsIcon({ isActive = false }: { isActive?: boolean }) {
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
          <Path d="M16.5234 2H8.14337C4.50337 2 2.33337 4.17 2.33337 7.81V16.19C2.33337 19.83 4.50337 22 8.14337 22H16.5234C20.1634 22 22.3334 19.83 22.3334 16.19V7.81C22.3334 4.17 20.1634 2 16.5234 2ZM10.3034 14.9L8.05337 17.15C7.90337 17.3 7.71337 17.37 7.52337 17.37C7.33337 17.37 7.13337 17.3 6.99337 17.15L6.24337 16.4C5.94337 16.11 5.94337 15.63 6.24337 15.34C6.53337 15.05 7.00337 15.05 7.30337 15.34L7.52337 15.56L9.24337 13.84C9.53337 13.55 10.0034 13.55 10.3034 13.84C10.5934 14.13 10.5934 14.61 10.3034 14.9ZM10.3034 7.9L8.05337 10.15C7.90337 10.3 7.71337 10.37 7.52337 10.37C7.33337 10.37 7.13337 10.3 6.99337 10.15L6.24337 9.4C5.94337 9.11 5.94337 8.63 6.24337 8.34C6.53337 8.05 7.00337 8.05 7.30337 8.34L7.52337 8.56L9.24337 6.84C9.53337 6.55 10.0034 6.55 10.3034 6.84C10.5934 7.13 10.5934 7.61 10.3034 7.9ZM17.8934 16.62H12.6434C12.2334 16.62 11.8934 16.28 11.8934 15.87C11.8934 15.46 12.2334 15.12 12.6434 15.12H17.8934C18.3134 15.12 18.6434 15.46 18.6434 15.87C18.6434 16.28 18.3134 16.62 17.8934 16.62ZM17.8934 9.62H12.6434C12.2334 9.62 11.8934 9.28 11.8934 8.87C11.8934 8.46 12.2334 8.12 12.6434 8.12H17.8934C18.3134 8.12 18.6434 8.46 18.6434 8.87C18.6434 9.28 18.3134 9.62 17.8934 9.62Z" fill="#F4EE52"/>
        </> : <>
          <Path d="M12.7033 8.88H17.9533" stroke="#A1A1A1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <Path d="M6.71333 8.88L7.46333 9.63L9.71333 7.38" stroke="#A1A1A1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <Path d="M12.7033 15.88H17.9533" stroke="#A1A1A1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <Path d="M6.71333 15.88L7.46333 16.63L9.71333 14.38" stroke="#A1A1A1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <Path d="M2.33334 12.95V15C2.33334 20 4.33334 22 9.33334 22H15.3333C20.3333 22 22.3333 20 22.3333 15V9C22.3333 4 20.3333 2 15.3333 2H9.33334C4.33334 2 2.33334 4 2.33334 9" stroke="#A1A1A1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </>}
        
      </Svg>
    </View>
  );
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
