import { memo } from 'react';
import Svg, { Path } from 'react-native-svg';
import { useFinance } from '@/hooks/useFinance';
interface MonogramProps {size?:number;}
export const Monogram=memo(function Monogram({size=40}:MonogramProps){const {colors}=useFinance();return <Svg width={size} height={size} viewBox="0 0 48 48" accessibilityLabel="VIORA VI monogram" accessible><Path d="M5 8h8l10 27L33 8h8L25 43h-5Z" fill={colors.primary}/><Path d="M37 19h6v24h-6Z" fill={colors.text}/></Svg>;});
