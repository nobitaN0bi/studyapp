import React, { useEffect, useState, useCallback } from 'react';
import { View, StyleSheet, Text, ScrollView, Image, TouchableOpacity, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography, spacing, borders } from '../../theme/swiss';
import { api, isOnline, checkConnectivity } from '../../services/api';

interface FeedItem {
    type: 'video' | 'question' | 'insight';
    title: string;
    content?: string;
    thumbnail?: string;
    subject: string;
    difficulty?: string;
}

export default function FeedScreen() {
    const [feed, setFeed] = useState<FeedItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [isOffline, setIsOffline] = useState(false);

    const fetchFeed = useCallback(async () => {
        setLoading(true);
        const online = await checkConnectivity();
        setIsOffline(!online);

        try {
            const data = await api.getFeed();

            // Transform the response into FeedItem format
            const items: FeedItem[] = [];

            // Add videos
            if (data.videos) {
                data.videos.forEach((v: any) => items.push({
                    type: 'video',
                    title: v.title,
                    content: v.duration,
                    thumbnail: v.thumbnail,
                    subject: v.subject || 'General',
                    difficulty: v.chapter,
                }));
            }

            // Add questions
            if (data.questions) {
                data.questions.forEach((q: any) => items.push({
                    type: 'question',
                    title: q.title,
                    content: q.content,
                    subject: q.subject || 'General',
                    difficulty: q.chapter,
                }));
            }

            // Add insights
            if (data.insights) {
                data.insights.forEach((i: any) => items.push({
                    type: 'insight',
                    title: i.type?.toUpperCase() || 'TIP',
                    content: i.content,
                    subject: 'Study Tip',
                }));
            }

            setFeed(items);
        } catch (error) {
            console.error('Error fetching feed:', error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchFeed();
    }, [fetchFeed]);

    const renderFeedItem = (item: FeedItem, index: number) => {
        return (
            <TouchableOpacity key={index} style={styles.card}>
                {item.type === 'video' && item.thumbnail && (
                    <View style={styles.thumbnailContainer}>
                        <Image source={{ uri: item.thumbnail }} style={styles.thumbnail} />
                        <View style={styles.durationBadge}>
                            <Text style={styles.durationText}>{item.content}</Text>
                        </View>
                        <View style={styles.playIcon}>
                            <Text style={styles.playText}>▶</Text>
                        </View>
                    </View>
                )}

                <View style={styles.cardContent}>
                    <View style={styles.tagRow}>
                        <View style={[styles.tag, { backgroundColor: item.type === 'insight' ? colors.accent : colors.muted }]}>
                            <Text style={[styles.tagText, item.type === 'insight' && { color: colors.textInverse }]}>
                                {item.subject.toUpperCase()}
                            </Text>
                        </View>
                        {item.difficulty && (
                            <Text style={styles.metaText}>{item.difficulty.toUpperCase()}</Text>
                        )}
                    </View>

                    <Text style={styles.title}>{item.title}</Text>

                    {item.type !== 'video' && item.content && (
                        <Text style={styles.description}>{item.content}</Text>
                    )}
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Offline Banner */}
            {isOffline && (
                <View style={styles.offlineBanner}>
                    <Ionicons name="cloud-offline-outline" size={16} color="#FFFFFF" />
                    <Text style={styles.offlineText}>OFFLINE MODE - SHOWING CACHED DATA</Text>
                </View>
            )}

            <View style={styles.header}>
                <Text style={styles.headerTitle}>FEED</Text>
                <Text style={styles.headerSubtitle}>YOUR GRAND SCHEME</Text>
            </View>

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                refreshControl={<RefreshControl refreshing={loading} onRefresh={fetchFeed} />}
            >
                {Array.isArray(feed) && feed.map((item, index) => renderFeedItem(item, index))}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    offlineBanner: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.accent,
        paddingVertical: 8,
        gap: 8,
    },
    offlineText: {
        fontSize: 11,
        fontWeight: '700',
        color: '#FFFFFF',
        letterSpacing: 1,
    },
    header: {
        paddingHorizontal: spacing[4],
        paddingVertical: spacing[4],
        borderBottomWidth: borders.thin,
        borderBottomColor: colors.border,
    },
    headerTitle: {
        fontFamily: typography.fontFamily,
        fontSize: typography.sizes['3xl'],
        fontWeight: typography.weights.black,
        color: colors.foreground,
        letterSpacing: -1,
    },
    headerSubtitle: {
        fontFamily: typography.fontFamily,
        fontSize: typography.sizes.xs,
        fontWeight: typography.weights.bold,
        color: colors.accent,
        letterSpacing: 2,
        marginTop: spacing[1],
    },
    scrollContent: {
        padding: spacing[4],
        gap: spacing[4],
    },
    card: {
        backgroundColor: colors.background,
        borderWidth: borders.default,
        borderColor: colors.border,
        overflow: 'hidden',
    },
    thumbnailContainer: {
        height: 200,
        backgroundColor: colors.muted,
        position: 'relative',
    },
    thumbnail: {
        width: '100%',
        height: '100%',
    },
    durationBadge: {
        position: 'absolute',
        bottom: spacing[2],
        right: spacing[2],
        backgroundColor: 'rgba(0,0,0,0.8)',
        paddingHorizontal: spacing[2],
        paddingVertical: spacing[1],
    },
    durationText: {
        color: '#FFF',
        fontSize: typography.sizes.xs,
        fontWeight: 'bold',
    },
    playIcon: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        marginLeft: -25,
        marginTop: -25,
        width: 50,
        height: 50,
        backgroundColor: 'rgba(0,0,0,0.6)',
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#FFF',
    },
    playText: {
        color: '#FFF',
        fontSize: 20,
        marginLeft: 4,
    },
    cardContent: {
        padding: spacing[4],
    },
    tagRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: spacing[3],
    },
    tag: {
        paddingHorizontal: spacing[2],
        paddingVertical: spacing[1],
        backgroundColor: colors.muted,
    },
    tagText: {
        fontFamily: typography.fontFamily,
        fontSize: 10,
        fontWeight: 'bold',
        letterSpacing: 1,
        color: colors.textSecondary,
    },
    metaText: {
        fontFamily: typography.fontFamily,
        fontSize: 10,
        fontWeight: 'bold',
        color: colors.textMuted,
        letterSpacing: 1,
    },
    title: {
        fontFamily: typography.fontFamily,
        fontSize: typography.sizes.lg,
        fontWeight: typography.weights.bold,
        color: colors.foreground,
        marginBottom: spacing[2],
        lineHeight: 24,
    },
    description: {
        fontFamily: typography.fontFamily,
        fontSize: typography.sizes.sm,
        color: colors.textSecondary,
        lineHeight: 20,
    },
});
