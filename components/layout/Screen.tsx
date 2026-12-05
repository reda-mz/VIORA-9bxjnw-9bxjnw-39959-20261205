import { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { useFinance } from '@/hooks/useFinance';
import { IconButton, Label, Loading } from '@/components/ui/Kit';
import { space } from '@/constants/theme';
interface ScreenProps { children:ReactNode; title:string; subtitle?:string; scroll?:boolean }
export function Screen({children,title,subtitle,scroll=true}:ScreenProps){const {colors,rtl,ready,error,t}=useFinance();const router=useRouter();const header=<View style={styles.header}><View style={[styles.brandRow,{flexDirection:rtl?'row-reverse':'row'}]}><View style={styles.brand}><Feather name="aperture" color={colors.primary} size={26}/><Label bold size={24}>VIORA<TextMark/></Label></View><IconButton name="sliders" label={t('settings')} onPress={()=>router.push('/settings')}/></View><View style={styles.title}><Label bold size={28}>{title}</Label>{subtitle?<Label muted size={16}>{subtitle}</Label>:null}</View>{error?<Label color={colors.danger}>{error}</Label>:null}</View>;return <SafeAreaView edges={['top']} style={[styles.root,{backgroundColor:colors.bg}]}>{scroll?<ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>{header}{ready?children:<Loading/>}<View style={styles.footer}><Label size={12} muted>{t('local')} · VIORA</Label></View></ScrollView>:<View style={styles.flexContent}>{header}{ready?children:<Loading/>}</View>}</SafeAreaView>;}
function TextMark(){return null;}
const styles=StyleSheet.create({root:{flex:1},scroll:{flex:1},content:{padding:space.lg,paddingBottom:space.xl,gap:space.lg,maxWidth:1120,width:'100%',alignSelf:'center'},flexContent:{flex:1,padding:space.lg,gap:space.md,maxWidth:1120,width:'100%',alignSelf:'center'},header:{gap:space.lg},brandRow:{justifyContent:'space-between',alignItems:'center'},brand:{flexDirection:'row',alignItems:'center',gap:space.sm},title:{gap:space.xs},footer:{paddingTop:space.md,alignItems:'center'}});
