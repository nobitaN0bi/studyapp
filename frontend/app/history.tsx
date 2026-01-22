import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { api } from '../services/api';

interface HistoryItem {
    id: string;
    title: string;
    subject: string;
    type: 'question' | 'flashcard' | 'video';
    timestamp: string;
    status?: 'solved' | 'attempted' | 'viewed';
}

export default function HistoryScreen() {
    const [history, setHistory] = useState<HistoryItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<'all' | 'question' | 'flashcard' | 'video'>('all');

    useEffect(() => {
        loadHistory();
    }, []);

    const loadHistory = async () => {
        setLoading(true);
        try {
            // Mock history data - in production, fetch from API
            const mockHistory: HistoryItem[] = [
                {
                    id: 'h1',
                    title: 'Solved: Quadratic equation x² + 2x + 1 = 0',
                    subject: 'Mathematics',
                    type: 'question',
                    timestamp: '2 hours ago',
                    status: 'solved'
                },
                {
                    id: 'h2',
                    title: 'Reviewed: Integration by Parts formula',
                    subject: 'Mathematics',
                    type: 'flashcard',
                    timestamp: '3 hours ago',
                    status: 'solved'
                },
                {
                    id: 'h3',
                    title: 'Watched: Newton\'s Laws Visualized',
                    subject: 'Physics',
                    type: 'video',
                    timestamp: '5 hours ago',
                    status: 'viewed'
                },
                {
                    id: 'h4',
                    title: 'Attempted: VSEPR theory explanation',
                    subject: 'Chemistry',
                    type: 'question',
                    timestamp: '1 day ago',
                    status: 'attempted'
                },
                {
                    id: 'h5',
                    title: 'Solved: Projectile motion problem',
                    subject: 'Physics',
                    type: 'question',
                    timestamp: '1 day ago',
                    status: 'solved'
                },
                {
                    id: 'h6',
                    title: 'Reviewed: Ohm\'s Law',
                    subject: 'Physics',
                    type: 'flashcard',
                    timestamp: '2 days ago',
                    status: 'solved'
                },
                {
                    id: 'h7',
                    title: 'Watched: Organic Reactions Masterclass',
                    subject: 'Chemistry',
                    type: 'video',
                    timestamp: '2 days ago',
                    status: 'viewed'
                },
            ];
            setHistory(mockHistory);
        } catch (error) {
            console.error('Error loading history:', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredHistory = filter === 'all'
        ? history
        : history.filter(item => item.type === filter);

    const getIcon = (type: string) => {
        switch (type) {
            case 'question': return 'help-circle';
            case 'flashcard': return 'albums';
            case 'video': return 'play-circle';
            default: return 'document';
        }
    };

    const getStatusColor = (status?: string) => {
        switch (status) {
            case 'solved': return '#4CAF50';
            case 'attempted': return '#FF9800';
            case 'viewed': return '#2196F3';
            default: return '#999';
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#000" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>HISTORY</Text>
            </View>

            {/* Filter Tabs */}
            <View style={styles.filterTabs}>
                {(['all', 'question', 'flashcard', 'video'] as const).map((f) => (
                    <TouchableOpacity
                        key={f}
                        style={[styles.filterTab, filter === f && styles.filterTabActive]}
                        onPress={() => setFilter(f)}
                    >
                        <Text style={[styles.filterTabText, filter === f && styles.filterTabTextActive]}>
                            {f.toUpperCase()}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <ScrollView
                contentContainerStyle={styles.content}
                refreshControl={<RefreshControl refreshing={loading} onRefresh={loadHistory} />}
            >
                {filteredHistory.length > 0 ? (
                    filteredHistory.map((item) => (
                        <TouchableOpacity key={item.id} style={styles.historyItem}>
                            <View style={[styles.iconContainer, { backgroundColor: getStatusColor(item.status) + '20' }]}>
                                <Ionicons name={getIcon(item.type) as any} size={20} color={getStatusColor(item.status)} />
                            </View>
                            <View style={styles.itemContent}>
                                <Text style={styles.itemTitle} numberOfLines={2}>{item.title}</Text>
                                <View style={styles.itemMeta}>
                                    <Text style={styles.subjectTag}>{item.subject}</Text>
                                    <Text style={styles.timestamp}>{item.timestamp}</Text>
                                </View>
                            </View>
                            <Ionicons name="chevron-forward" size={20} color="#CCC" />
                        </TouchableOpacity>
                    ))
                ) : (
                    <View style={styles.emptyState}>
                        <Ionicons name="time-outline" size={48} color="#CCC" />
                        <Text style={styles.emptyText}>No history yet</Text>
                        <Text style={styles.emptySubtext}>Start learning to see your activity here</Text>
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 16,
        borderBottomWidth: 2,
        borderBottomColor: '#000',
        gap: 16,
    },
    backButton: {
        padding: 4,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '900',
        letterSpacing: 1,
    },
    filterTabs: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        paddingVertical: 12,
        gap: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    filterTab: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 4,
        backgroundColor: '#F5F5F5',
    },
    filterTabActive: {
        backgroundColor: '#000',
    },
    filterTabText: {
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 1,
        color: '#666',
    },
    filterTabTextActive: {
        color: '#FFF',
    },
    content: {
        padding: 16,
        gap: 12,
    },
    historyItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#FAFAFA',
        borderWidth: 1,
        borderColor: '#E0E0E0',
        gap: 12,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    itemContent: {
        flex: 1,
        gap: 6,
    },
    itemTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#000',
    },
    itemMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    subjectTag: {
        fontSize: 10,
        fontWeight: '700',
        color: '#FF3000',
        letterSpacing: 1,
    },
    timestamp: {
        fontSize: 11,
        color: '#999',
    },
    emptyState: {
        alignItems: 'center',
        paddingVertical: 60,
        gap: 12,
    },
    emptyText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#666',
    },
    emptySubtext: {
        fontSize: 13,
        color: '#999',
    },
});
