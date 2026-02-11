import { Path, Svg } from 'react-native-svg';

export function ArrowBottomIcon({isActive = false} : {isActive?: boolean}) {
    return (
        <Svg width="16" height="17" viewBox="0 0 16 17" fill="none">
            {
                isActive ?
                <>
                    <Path d="M11.853 10.4211L8.00001 6.57904L4.14699 10.4211" stroke="#292D32" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </>
                :
                <>
                    <Path d="M4.14697 6.57886L7.99999 10.421L11.853 6.57886" stroke="#292D32" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </>
            }
            
        </Svg>
    )
}
