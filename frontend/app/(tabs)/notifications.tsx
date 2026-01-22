import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
    ActivityIndicator,
    TextInput
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { api } from '../../services/api';
import { useStore } from '../../store/useStore';

type InboxTab = 'CHATS' | 'GROUPS' | 'HELP';

export default function InboxScreen() {
    const router = useRouter();
    const { user } = useStore();
    const [activeTab, setActiveTab] = useState<InboxTab>('CHATS');
    const [inbox, setInbox] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        loadInbox();
    }, [user]);

    const loadInbox = async () => {
        if (!user) return;
        setLoading(true);
        try {
            const data = await api.getInbox(user.id);
            setInbox(data);
        } catch (error) {
            console.error('Failed to load inbox:', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredItems = inbox.filter(item => {
        if (activeTab === 'CHATS') return item.type === 'direct';
        if (activeTab === 'GROUPS') return item.type === 'group';
        return false; // Help requests tab handled separately or mock for now
    });

    const renderHeader = () => (
        <View style={styles.header}>
            <View style={styles.headerTop}>
                <View>
                    <Text style={styles.sectionLabel}>05. CONNECT</Text>
                    <Text style={styles.heroTitle}>SOCIAL</Text>
                </View>
                <TouchableOpacity style={styles.searchButton}>
                    <Ionicons name="search" size={24} color="#000" />
                </TouchableOpacity>
            </View>

            <View style={styles.tabContainer}>
                {(['CHATS', 'GROUPS', 'HELP'] as InboxTab[]).map((tab) => (
                    <TouchableOpacity
                        key={tab}
                        style={[styles.tab, activeTab === tab && styles.activeTab]}
                        onPress={() => setActiveTab(tab)}
                    >
                        <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
                            {tab}
                        </Text>
                        {tab === 'CHATS' && inbox.some(i => i.unread) && <View style={styles.unreadBadge} />}
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );

    const renderChatList = () => {
        if (loading) {
            return (
                <View style={styles.centerContainer}>
                    <ActivityIndicator color="#FF3000" />
                </View>
            );
        }

        if (filteredItems.length === 0) {
            return (
                <View style={styles.centerContainer}>
                    <Ionicons name="chatbubbles-outline" size={64} color="#CCC" />
                    <Text style={styles.emptyText}>NO CONVERSATIONS YET</Text>
                    <TouchableOpacity style={styles.actionButton}>
                        <Text style={styles.actionButtonText}>FIND FRIENDS</Text>
                    </TouchableOpacity>
                </View>
            );
        }

        return (
            <ScrollView style={styles.content}>
                {filteredItems.map((item) => (
                    <TouchableOpacity
                        key={item.id}
                        style={[styles.inboxItem, item.unread && styles.unreadItem]}
                        onPress={() => router.push(`/conversation/${item.id}`)}
                    >
                        <View style={styles.avatarContainer}>
                            {item.type === 'direct' ? (
                                <Image source={{ uri: item.user.avatar }} style={styles.avatar} />
                            ) : (
                                <View style={[styles.avatar, styles.groupAvatar]}>
                                    <Ionicons name="people" size={20} color="#FFF" />
                                </View>
                            )}
                            {item.unread && <View style={styles.unreadDot} />}
                        </View>

                        <View style={styles.itemInfo}>
                            <View style={styles.itemHeader}>
                                <Text style={styles.itemName} numberOfLines={1}>
                                    {item.type === 'direct' ? item.user.name : item.group_name}
                                </Text>
                                <Text style={styles.timestamp}>{item.timestamp}</Text>
                            </View>
                            <Text style={[styles.lastMessage, item.unread && styles.lastMessageUnread]} numberOfLines={1}>
                                {item.last_message}
                            </Text>
                        </View>

                        <Ionicons name="chevron-forward" size={20} color="#DDD" />
                    </TouchableOpacity>
                ))}
            </ScrollView>
        );
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {renderHeader()}
            <View style={styles.searchBarContainer}>
                <Ionicons name="search-outline" size={18} color="#666" />
                <TextInput
                    style={styles.searchBar}
                    placeholder="SEARCH MESSAGES..."
                    placeholderTextColor="#666"
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />
            </View>
            {renderChatList()}

            <TouchableOpacity
                style={styles.fab}
                onPress={() => router.push('/new-message')}
            >
                <Ionicons name="add" size={32} color="#FFF" />
            </TouchableOpacity>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    header: {
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 20,
        paddingTop: 16,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 24,
    },
    sectionLabel: {
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 2,
        color: '#FF3000',
        marginBottom: 8,
    },
    heroTitle: {
        fontSize: 48,
        fontWeight: '900',
        color: '#000000',
        letterSpacing: -2,
        lineHeight: 48,
    },
    searchButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#F5F5F5',
        justifyContent: 'center',
        alignItems: 'center',
    },
    tabContainer: {
        flexDirection: 'row',
        gap: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    tab: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingBottom: 12,
        borderBottomWidth: 3,
        borderBottomColor: 'transparent',
    },
    activeTab: {
        borderBottomColor: '#FF3000',
    },
    tabText: {
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 1,
        color: '#999',
    },
    activeTabText: {
        color: '#000',
    },
    unreadBadge: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#FF3000',
        marginLeft: 4,
    },
    searchBarContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F5F5F5',
        margin: 20,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 8,
    },
    searchBar: {
        flex: 1,
        marginLeft: 10,
        fontSize: 12,
        fontWeight: '600',
        letterSpacing: 1,
    },
    content: {
        flex: 1,
    },
    inboxItem: {
        flexDirection: 'row',
        padding: 20,
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    unreadItem: {
        backgroundColor: '#FFF8F6',
    },
    avatarContainer: {
        position: 'relative',
        marginRight: 16,
    },
    avatar: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#EEE',
    },
    groupAvatar: {
        backgroundColor: '#000',
        justifyContent: 'center',
        alignItems: 'center',
    },
    unreadDot: {
        position: 'absolute',
        top: 0,
        right: 0,
        width: 14,
        height: 14,
        borderRadius: 7,
        backgroundColor: '#FF3000',
        borderWidth: 2,
        borderColor: '#FFF',
    },
    itemInfo: {
        flex: 1,
        marginRight: 12,
    },
    itemHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    itemName: {
        fontSize: 16,
        fontWeight: '800',
        color: '#000',
    },
    timestamp: {
        fontSize: 10,
        color: '#999',
        fontWeight: '600',
    },
    lastMessage: {
        fontSize: 14,
        color: '#666',
        lineHeight: 20,
    },
    lastMessageUnread: {
        color: '#000',
        fontWeight: '700',
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 40,
    },
    emptyText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#999',
        marginTop: 16,
        letterSpacing: 2,
    },
    actionButton: {
        marginTop: 24,
        backgroundColor: '#000',
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 4,
    },
    actionButtonText: {
        color: '#FFF',
        fontSize: 12,
        fontWeight: '800',
        letterSpacing: 1,
    },
    fab: {
        position: 'absolute',
        bottom: 24,
        right: 24,
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: '#000',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 6,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    }
});
