import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AlertProvider } from '@/template';
import { FinanceProvider } from '@/contexts/FinanceContext';
import { SecurityProvider } from '@/contexts/SecurityContext';
import { useAppSecurity } from '@/hooks/useAppSecurity';
import { AppLock } from '@/components/feature/AppLock';
import { useFinance } from '@/hooks/useFinance';
import { Onboarding } from '@/components/feature/Onboarding';
import { Loading } from '@/components/ui/Kit';
import { SafeAreaView } from 'react-native-safe-area-context';
export default function RootLayout(){return <AlertProvider><SafeAreaProvider><SecurityProvider><FinanceProvider><Navigation/></FinanceProvider></SecurityProvider></SafeAreaProvider></AlertProvider>;}
function Navigation(){const {colors,data,t,ready,theme,activeId,error}=useFinance();const security=useAppSecurity();if(!ready||!security.ready)return <SafeAreaView style={{flex:1,backgroundColor:colors.bg}}><Loading/></SafeAreaView>;if(security.locked)return <AppLock/>;return <><StatusBar style={theme==='dark'?'light':'dark'}/>{!data.settings.onboarding&&!error?<Onboarding key={activeId}/>:<Stack key={activeId} screenOptions={{headerShown:false,animation:'none',contentStyle:{backgroundColor:colors.bg}}}><Stack.Screen name="(tabs)"/><Stack.Screen name="settings" options={{headerShown:true,title:t('settings'),headerStyle:{backgroundColor:colors.bg},headerTintColor:colors.text,headerShadowVisible:false}}/></Stack>}</>;}
