import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import * as FileSystem from 'expo-file-system/legacy';
import { FinanceData } from '@/services/models';
import { workspaceKey } from '@/services/storage';
// Called only after an explicit profile-data deletion and successful workspace persistence.
export async function cleanupDeletedProfile(retained:FinanceData[],removeLegacy:boolean){const raw=await AsyncStorage.getItem(workspaceKey);if(!raw)return;const stored=JSON.parse(raw);if(JSON.stringify(stored.profiles?.map((p:{data:FinanceData})=>p.data))!==JSON.stringify(retained))return;if(removeLegacy)await AsyncStorage.removeItem('viora.finance.v1');if(Platform.OS==='web')return;const directory=`${FileSystem.documentDirectory}viora-attachments/`;const exists=await FileSystem.getInfoAsync(directory);if(!exists.exists)return;const keep=new Set(retained.flatMap(d=>[...d.transactions,...d.trash].flatMap(t=>t.attachments.map(a=>a.uri))));const filenames=await FileSystem.readDirectoryAsync(directory);await Promise.all(filenames.map(async name=>{const uri=`${directory}${name}`;if(!keep.has(uri))await FileSystem.deleteAsync(uri,{idempotent:true});}));}
