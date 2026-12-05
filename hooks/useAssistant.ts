import { useCallback, useState } from 'react';
import { useFinance } from '@/hooks/useFinance';
import { analyzeLocally, Message } from '@/services/assistant';
import { newId } from '@/services/finance';
export function useAssistant(){const {data}=useFinance();const [input,setInput]=useState('');const [messages,setMessages]=useState<Message[]>([]);const send=useCallback((question?:string)=>{const text=(question||input).trim();if(!text)return;setMessages(previous=>[...previous,{id:newId(),role:'user',text},{id:newId(),role:'assistant',text:analyzeLocally(data,text)}]);setInput('');},[input,data]);return {input,setInput,messages,send};}
