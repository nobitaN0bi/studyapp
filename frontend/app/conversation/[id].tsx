import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    TextInput,
    KeyboardAvoidingView,
    Platform,
    ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { api } from '../../services/api';
import { useStore } from '../../store/useStore';

export default function ConversationScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const { user } = useStore();
    const scrollViewRef = useRef<ScrollView>(null);

    const [messages, setMessages] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [inputText, setInputText] = useState('');
    const [headerTitle, setHeaderTitle] = useState('CHAT');

    useEffect(() => {
        loadData();
    }, [id]);

    const loadData = async () => {
        setLoading(true);
        try {
            // In a real app, we'd fetch conversation details too
            const msgs = await api.getConversation(id as string);
            setMessages(msgs);
            // Mock title logic
            setHeaderTitle(id === 'group_1' ? 'PHYSICS LEGENDS' : 'ARJUN');
        } catch (error) {
            console.error('Failed to load conversation:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSend = async () => {
        if (!inputText.trim() || !user) return;

        const newMessage = {
            sender_id: user.id,
            content: inputText,
            message_type: 'text'
        };

        // UI Optimistic update
        const tempMsg = { ...newMessage, id: Date.now().toString(), timestamp: new Date().toISOString() };
        setMessages(prev => [...prev, tempMsg]);
        setInputText('');

        try {
            await api.sendMessage({
                sender_id: user.id,
                content: inputText,
                recipient_id: id as string // Mock logic
            });
        } catch (error) {
            console.error('Failed to send message:', error);
        }
    };

    const renderMessage = (msg: any) => {
        const isMe = msg.sender_id === user?.id;

        return (
            <View key={msg.id} style={[styles.messageRow, isMe ? styles.myMessageRow : styles.otherMessageRow]}>
                <View style={[
                    styles.bubble,
                    isMe ? styles.myBubble : styles.otherBubble,
                    msg.message_type === 'asset' && styles.assetBubble
                ]}>
                    {msg.message_type === 'asset' ? (
                        <TouchableOpacity
                            style={styles.assetCard}
                            onPress={() => router.push(`/question/${msg.asset_id}`)}
                        >
                            <View style={styles.assetHeader}>
                                <Ionicons name="sparkles" size={16} color="#FF3000" />
                                <Text style={styles.assetHeaderText}>LEARNING ASSET</Text>
                            </View>
                            <Text style={styles.assetContent}>{msg.content}</Text>
                            <View style={styles.assetFooter}>
                                <Text style={styles.assetAction}>VIEW FINDING</Text>
                                <Ionicons name="arrow-forward" size={12} color="#000" />
                            </View>
                        </TouchableOpacity>
                    ) : (
                        <Text style={[styles.messageText, isMe && styles.myMessageText]}>
                            {msg.content}
                        </Text>
                    )}
                    <Text style={[styles.timeText, isMe && styles.myTimeText]}>
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </Text>
                </View>
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#000" />
                </TouchableOpacity>
                <View style={styles.headerInfo}>
                    <Text style={styles.headerSubtitle}>ACTIVE LEARNING CHAT</Text>
                    <Text style={styles.headerTitle}>{headerTitle}</Text>
                </View>
                <TouchableOpacity style={styles.optionsButton}>
                    <Ionicons name="ellipsis-vertical" size={20} color="#000" />
                </TouchableOpacity>
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                style={styles.flex1}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
            >
                {loading ? (
                    <View style={styles.centerContainer}>
                        <ActivityIndicator color="#FF3000" />
                    </View>
                ) : (
                    <ScrollView
                        ref={scrollViewRef}
                        style={styles.messagesList}
                        contentContainerStyle={styles.messagesContent}
                        onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
                    >
                        <Text style={styles.dateSeparator}>TODAY</Text>
                        {messages.map(renderMessage)}
                    </ScrollView>
                )}

                {/* Input */}
                <View style={styles.inputContainer}>
                    <TouchableOpacity style={styles.attachButton}>
                        <Ionicons name="add" size={24} color="#000" />
                    </TouchableOpacity>
                    <TextInput
                        style={styles.input}
                        placeholder="TYPE A MESSAGE..."
                        placeholderTextColor="#999"
                        value={inputText}
                        onChangeText={setInputText}
                        multiline
                    />
                    <TouchableOpacity
                        style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
                        onPress={handleSend}
                        disabled={!inputText.trim()}
                    >
                        <Ionicons name="send" size={20} color="#FFF" />
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    flex1: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 4,
        borderBottomColor: '#000',
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
    },
    headerInfo: {
        flex: 1,
        marginLeft: 8,
    },
    headerSubtitle: {
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 1,
        color: '#FF3000',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '900',
        color: '#000',
    },
    optionsButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    messagesList: {
        flex: 1,
        backgroundColor: '#F9F9F9',
    },
    messagesContent: {
        padding: 16,
    },
    dateSeparator: {
        textAlign: 'center',
        fontSize: 10,
        fontWeight: '800',
        color: '#CCC',
        letterSpacing: 2,
        marginVertical: 20,
    },
    messageRow: {
        flexDirection: 'row',
        marginBottom: 16,
    },
    myMessageRow: {
        justifyContent: 'flex-end',
    },
    otherMessageRow: {
        justifyContent: 'flex-start',
    },
    bubble: {
        maxWidth: '80%',
        padding: 12,
        borderRadius: 4,
        borderWidth: 1,
    },
    myBubble: {
        backgroundColor: '#000',
        borderColor: '#000',
    },
    otherBubble: {
        backgroundColor: '#FFF',
        borderColor: '#E0E0E0',
    },
    assetBubble: {
        padding: 0,
        overflow: 'hidden',
        borderColor: '#000',
        borderWidth: 2,
    },
    messageText: {
        fontSize: 15,
        lineHeight: 22,
        color: '#000',
    },
    myMessageText: {
        color: '#FFF',
    },
    timeText: {
        fontSize: 9,
        fontWeight: '700',
        marginTop: 4,
        color: '#999',
    },
    myTimeText: {
        color: '#666',
        textAlign: 'right',
    },
    assetCard: {
        backgroundColor: '#FFF',
        width: 240,
    },
    assetHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F5F5F5',
        padding: 8,
        gap: 6,
    },
    assetHeaderText: {
        fontSize: 10,
        fontWeight: '800',
        letterSpacing: 1,
        color: '#000',
    },
    assetContent: {
        padding: 12,
        fontSize: 13,
        fontWeight: '600',
        color: '#000',
    },
    assetFooter: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 10,
        borderTopWidth: 1,
        borderTopColor: '#F0F0F0',
    },
    assetAction: {
        fontSize: 11,
        fontWeight: '800',
        color: '#000',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        backgroundColor: '#FFF',
        borderTopWidth: 2,
        borderTopColor: '#000',
        gap: 12,
    },
    attachButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    input: {
        flex: 1,
        backgroundColor: '#F5F5F5',
        borderRadius: 8,
        paddingHorizontal: 16,
        paddingVertical: 10,
        fontSize: 14,
        maxHeight: 100,
        fontWeight: '600',
    },
    sendButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#FF3000',
        justifyContent: 'center',
        alignItems: 'center',
    },
    sendButtonDisabled: {
        backgroundColor: '#CCC',
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyText: {
        marginTop: 12,
        color: '#999',
        fontWeight: '700',
    }
});
