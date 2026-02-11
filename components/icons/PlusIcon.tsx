import { Path, Svg } from 'react-native-svg';

export function PlusIcon({isActive=false} : {isActive?: boolean}) {
    return (
        <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            {isActive ? <>
                <Path d="M12 2C6.49 2 2 6.49 2 12C2 17.51 6.49 22 12 22C17.51 22 22 17.51 22 12C22 6.49 17.51 2 12 2ZM16 12.75H12.75V16C12.75 16.41 12.41 16.75 12 16.75C11.59 16.75 11.25 16.41 11.25 16V12.75H8C7.59 12.75 7.25 12.41 7.25 12C7.25 11.59 7.59 11.25 8 11.25H11.25V8C11.25 7.59 11.59 7.25 12 7.25C12.41 7.25 12.75 7.59 12.75 8V11.25H16C16.41 11.25 16.75 11.59 16.75 12C16.75 12.41 16.41 12.75 16 12.75Z" fill="#F4EE52"/>
            </> : <>
                <Path d="M12 16V8" stroke="#F4EE52" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <Path d="M14.99 12H16" stroke="#F4EE52" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <Path d="M8 12H11.81" stroke="#F4EE52" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <Path d="M12 16V8" stroke="#F4EE52" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <Path d="M4 6C2.75 7.67 2 9.75 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2C10.57 2 9.2 2.3 7.97 2.85" stroke="#F4EE52" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </>}
        </Svg>
    )
}
