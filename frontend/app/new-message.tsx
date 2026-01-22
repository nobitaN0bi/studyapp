import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
    TextInput,
    ActivityIndicator,
    Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { api } from '../services/api';
import { useStore } from '../store/useStore';

export default function NewMessageScreen() {
    const router = useRouter();
    const { user } = useStore();
    const [friends, setFriends] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        loadFriends();
    }, []);

    const loadFriends = async () => {
        setLoading(true);
        try {
            const data = await api.getFriends(user?.id || 'mock_user_001');
            setFriends(data);
        } catch (error) {
            console.error('Failed to load friends:', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredFriends = friends.filter(f =>
        f.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="close" size={24} color="#000" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>NEW MESSAGE</Text>
            </View>
            <View style={styles.socialActionsContainer}>
                <TouchableOpacity
                    style={styles.socialActionButton}
                    onPress={() => Alert.alert('Import Contacts', 'Accessing contacts...')}
                >
                    <View style={[styles.socialIcon, { backgroundColor: '#E8F5E9' }]}>
                        <Ionicons name="person-add" size={20} color="#2E7D32" />
                    </View>
                    <Text style={styles.socialActionText}>IMPORT CONTACTS</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.socialActionButton}
                    onPress={() => Alert.alert('Invite Friends', 'Sharing invite link...')}
                >
                    <View style={[styles.socialIcon, { backgroundColor: '#E3F2FD' }]}>
                        <Ionicons name="share-social" size={20} color="#1565C0" />
                    </View>
                    <Text style={styles.socialActionText}>INVITE FRIENDS</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.searchContainer}>
                <Ionicons name="search" size={20} color="#999" />
                <TextInput
                    style={styles.input}
                    placeholder="SEARCH FRIENDS BY NAME..."
                    placeholderTextColor="#999"
                    value={search}
                    onChangeText={setSearch}
                    autoFocus
                />
            </View>

            <ScrollView style={styles.content}>
                <Text style={styles.sectionLabel}>YOUR FRIENDS</Text>

                {loading ? (
                    <ActivityIndicator style={styles.loader} color="#FF3000" />
                ) : filteredFriends.map(friend => (
                    <TouchableOpacity
                        key={friend.id}
                        style={styles.friendItem}
                        onPress={() => router.push(`/conversation/${friend.id}`)}
                    >
                        <Image source={{ uri: friend.avatar }} style={styles.avatar} />
                        <View style={styles.friendInfo}>
                            <Text style={styles.friendName}>{friend.name}</Text>
                            <Text style={styles.friendStatus}>{friend.status}</Text>
                        </View>
                        <Ionicons name="chatbubble-outline" size={20} color="#CCC" />
                    </TouchableOpacity>
                ))}

                <TouchableOpacity style={styles.groupAction}>
                    <View style={styles.groupIcon}>
                        <Ionicons name="people" size={24} color="#FFF" />
                    </View>
                    <Text style={styles.groupText}>CREATE NEW GROUP</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView >
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFF',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#EEE',
    },
    backButton: {
        marginRight: 16,
    },
    headerTitle: {
        fontSize: 14,
        fontWeight: '900',
        letterSpacing: 2,
    },
    socialActionsContainer: {
        flexDirection: 'row',
        padding: 16,
        gap: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#F5F5F5',
    },
    socialActionButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        backgroundColor: '#FFF',
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 8,
        gap: 8,
    },
    socialIcon: {
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    socialActionText: {
        fontSize: 10,
        fontWeight: '700',
        color: '#000',
        flex: 1,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderBottomWidth: 4,
        borderBottomColor: '#000',
    },
    input: {
        flex: 1,
        marginLeft: 12,
        fontSize: 14,
        fontWeight: '700',
    },
    content: {
        flex: 1,
    },
    sectionLabel: {
        fontSize: 10,
        fontWeight: '800',
        color: '#FF3000',
        letterSpacing: 1.5,
        padding: 20,
        paddingBottom: 10,
    },
    friendItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#F5F5F5',
    },
    avatar: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#F0F0F0',
    },
    friendInfo: {
        flex: 1,
        marginLeft: 16,
    },
    friendName: {
        fontSize: 15,
        fontWeight: '700',
    },
    friendStatus: {
        fontSize: 12,
        color: '#999',
        fontWeight: '600',
    },
    loader: {
        marginTop: 40,
    },
    groupAction: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        marginTop: 20,
        gap: 16,
    },
    groupIcon: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#000',
        justifyContent: 'center',
        alignItems: 'center',
    },
    groupText: {
        fontSize: 14,
        fontWeight: '900',
        letterSpacing: 1,
    }
});
