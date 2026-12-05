import { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Transaction } from '@/services/finance';
import { useFinance } from '@/hooks/useFinance';
import { Label } from '@/components/ui/Kit';
import { radius, space } from '@/constants/theme';
interface TransactionRowProps { item:Transaction; onPress:()=>void }
export const TransactionRow=memo(function TransactionRow({item,onPress}:TransactionRowProps){const {money,colors,category,data,rtl,t}=useFinance();const color=item.type==='income'?colors.success:item.type==='expense'?colors.danger:colors.primary;return <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={`${item.name}, ${money(item.amount)}, ${t('edit')}`} style={({pressed})=>[styles.row,{borderBottomColor:colors.border,flexDirection:rtl?'row-reverse':'row',opacity:pressed?.6:1}]}><View style={[styles.icon,{backgroundColor:colors.elevated}]}><Feather name={item.type==='income'?'arrow-down-left':item.type==='transfer'?'repeat':item.category==='Food'?'coffee':item.category==='Shopping'?'shopping-bag':item.category==='Transportation'?'truck':'arrow-up-right'} size={21} color={color}/></View><View style={styles.details}><Label bold size={16}>{item.name}</Label><Label muted size={13}>{item.type==='transfer'?t('transfer'):category(item.category)} · {data.accounts.find(a=>a.id===item.accountId)?.name}</Label><Label muted size={12}>{item.date}</Label></View><Label bold size={15} color={color}>{item.type==='income'?'+':item.type==='expense'?'−':''}{money(item.amount)}</Label></Pressable>;});
const styles=StyleSheet.create({row:{alignItems:'center',gap:space.sm,paddingVertical:space.md,borderBottomWidth:1},icon:{width:44,height:44,borderRadius:radius.sm,alignItems:'center',justifyContent:'center'},details:{flex:1,gap:3}});
