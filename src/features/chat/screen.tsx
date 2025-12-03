import { View, Text, TextInput, Pressable, KeyboardAvoidingView, Platform } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useState } from 'react';
import { useChatStore, Message } from './store';

export function ChatScreen() {
  const [input, setInput] = useState('');
  const { messages, addMessage } = useChatStore();

  const handleSend = () => {
    if (!input.trim()) return;
    
    addMessage(input.trim(), true);
    setInput('');
    
    // Simulate bot response
    setTimeout(() => {
      addMessage('I can help you manage your Lisk crypto. What would you like to know?', false);
    }, 1000);
  };

  const renderMessage = ({ item }: { item: Message }) => (
    <View className={`mb-3 ${item.isUser ? 'items-end' : 'items-start'}`}>
      <View className={`max-w-[80%] rounded-2xl px-4 py-3 ${
        item.isUser ? 'bg-blue-600' : 'bg-gray-200'
      }`}>
        <Text className={item.isUser ? 'text-white' : 'text-gray-900'}>
          {item.text}
        </Text>
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView 
      className="flex-1 bg-white"
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View className="flex-1 px-4 pt-4">
        <FlashList
          data={messages}
          renderItem={renderMessage}
          estimatedItemSize={80}
          keyExtractor={(item) => item.id}
        />
      </View>
      
      <View className="flex-row items-center px-4 py-3 border-t border-gray-200">
        <TextInput
          className="flex-1 bg-gray-100 rounded-full px-4 py-2 mr-2"
          placeholder="Ask about your crypto..."
          value={input}
          onChangeText={setInput}
        />
        <Pressable 
          className="bg-blue-600 rounded-full w-10 h-10 items-center justify-center active:bg-blue-700"
          onPress={handleSend}
        >
          <Text className="text-white font-bold">→</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}
