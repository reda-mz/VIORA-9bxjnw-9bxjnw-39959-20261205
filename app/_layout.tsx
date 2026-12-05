import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AlertProvider } from '@/template';
import { FinanceProvider } from '@/contexts/FinanceContext';
import { useFinance } from '@/hooks/useFinance';
export default function RootLayout(){return <AlertProvider><SafeAreaProvider><FinanceProvider><Navigation/></FinanceProvider></SafeAreaProvider></AlertProvider>;}
function Navigation(){const {colors,data,t}=useFinance();return <><StatusBar style={data.settings.theme==='dark'?'light':'dark'}/><Stack screenOptions={{headerShown:false,contentStyle:{backgroundColor:colors.bg}}}><Stack.Screen name="(tabs)"/><Stack.Screen name="settings" options={{headerShown:true,presentation:'modal',title:t('settings'),headerStyle:{backgroundColor:colors.bg},headerTintColor:colors.text,headerShadowVisible:false}}/></Stack></>;}
