import { useCallback, useState } from 'react';
import { useFinance } from '@/hooks/useFinance';
import { analyzeLocally, Message } from '@/services/assistant';
import { newId } from '@/services/finance';
export function useAssistant(){const {data,tx,recordAnalysis}=useFinance();const [input,setInput]=useState('');const [messages,setMessages]=useState<Message[]>([]);const send=useCallback((question?:string)=>{const text=(question||input).trim().slice(0,2000);if(!text)return;const reply=data.settings.aiAccess?analyzeLocally(data,text):tx('permission');setMessages(previous=>[...previous,{id:newId(),role:'user',text},{id:newId(),role:'assistant',text:reply}]);if(data.settings.aiAccess)recordAnalysis();setInput('');},[input,data,tx,recordAnalysis]);return {input,setInput,messages,send};}
