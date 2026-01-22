/**
 * VoxelWorld - Knowledge Map Visualization
 * ========================================
 * Interactive 2D voxel grid representing JEE concept mastery.
 * Each voxel represents a concept with visual state based on FSRS data.
 * 
 * States: Locked (grey) → Unlocked (color) → Mastered (gold/bright)
 *         Decaying concepts show a cracked/faded appearance via opacity.
 */

import React, { useEffect, useState, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Animated,
    Dimensions,
    ActivityIndicator,
    RefreshControl,
} from 'react-native';
import { colors, typography, spacing, subjectColors } from '../theme/swiss';
import { api } from '../services/api';
import mockService, { Voxel } from '../services/mock';
import { useStore } from '../store/useStore';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const VOXEL_SIZE = Math.floor((SCREEN_WIDTH - 80) / 6);

interface VoxelWorldProps {
    onConceptSelect?: (concept: Voxel) => void;
}

export default function VoxelWorld({ onConceptSelect }: VoxelWorldProps) {
    const [voxels, setVoxels] = useState<Voxel[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedSubject, setSelectedSubject] = useState<string>('Mathematics');
    const [refreshing, setRefreshing] = useState(false);
    const { user, setUser } = useStore();

    // Load voxel data from API or mock
    const loadVoxels = useCallback(async () => {
        try {
            const response = await api.getMasteryData?.();
            if (response?.voxels) {
                setVoxels(response.voxels);
            } else {
                throw new Error('No voxels in response');
            }
        } catch (error) {
            console.log('Using mock data for voxels');
            setVoxels(mockService.getVoxelMap());
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    // Initialize user if not present
    useEffect(() => {
        if (!user) {
            setUser(mockService.getUser());
        }
        loadVoxels();
    }, []);

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        loadVoxels();
    }, [loadVoxels]);

    // Get voxel color based on status
    const getVoxelStyle = (voxel: Voxel) => {
        const subjectColor = subjectColors[voxel.subject as keyof typeof subjectColors] || colors.foreground;

        switch (voxel.status) {
            case 'mastered':
                return {
                    backgroundColor: colors.accent,
                    opacity: 1,
                    borderColor: colors.foreground,
                };
            case 'unlocked':
                return {
                    backgroundColor: subjectColor,
                    opacity: 0.7 + voxel.mastery * 0.3,
                    borderColor: colors.foreground,
                };
            case 'decaying':
                return {
                    backgroundColor: subjectColor,
                    opacity: 0.4,
                    borderColor: colors.error,
                    borderStyle: 'dashed' as const,
                };
            case 'locked':
            default:
                return {
                    backgroundColor: colors.muted,
                    opacity: 0.3,
                    borderColor: colors.border,
                };
        }
    };

    // Filter voxels by selected subject
    const filteredVoxels = voxels.filter(v => v.subject === selectedSubject);

    // Group by chapter
    const groupedByChapter = filteredVoxels.reduce((acc, voxel) => {
        if (!acc[voxel.chapter]) acc[voxel.chapter] = [];
        acc[voxel.chapter].push(voxel);
        return acc;
    }, {} as Record<string, Voxel[]>);

    // Calculate stats
    const stats = {
        total: filteredVoxels.length,
        mastered: filteredVoxels.filter(v => v.status === 'mastered').length,
        unlocked: filteredVoxels.filter(v => v.status === 'unlocked').length,
        decaying: filteredVoxels.filter(v => v.status === 'decaying').length,
    };

    const subjects = ['Mathematics', 'Physics', 'Chemistry'];

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={colors.accent} />
                <Text style={styles.loadingText}>LOADING KNOWLEDGE MAP...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.sectionLabel}>01. EXPLORE</Text>
                <Text style={styles.heroTitle}>KNOWLEDGE{"\n"}WORLD</Text>
            </View>

            {/* Subject Tabs */}
            <View style={styles.subjectTabs}>
                {subjects.map((subject) => (
                    <TouchableOpacity
                        key={subject}
                        style={[
                            styles.subjectTab,
                            selectedSubject === subject && styles.subjectTabActive,
                        ]}
                        onPress={() => setSelectedSubject(subject)}
                    >
                        <Text style={[
                            styles.subjectTabText,
                            selectedSubject === subject && styles.subjectTabTextActive,
                        ]}>
                            {subject.slice(0, 4).toUpperCase()}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Stats Bar */}
            <View style={styles.statsBar}>
                <View style={styles.stat}>
                    <Text style={styles.statValue}>{stats.mastered}</Text>
                    <Text style={styles.statLabel}>MASTERED</Text>
                </View>
                <View style={styles.stat}>
                    <Text style={styles.statValue}>{stats.unlocked}</Text>
                    <Text style={styles.statLabel}>LEARNING</Text>
                </View>
                <View style={styles.stat}>
                    <Text style={[styles.statValue, stats.decaying > 0 && styles.statValueWarning]}>
                        {stats.decaying}
                    </Text>
                    <Text style={styles.statLabel}>DECAYING</Text>
                </View>
            </View>

            {/* Voxel Grid */}
            <ScrollView
                style={styles.scrollContainer}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                }
            >
                {Object.entries(groupedByChapter).map(([chapter, chapterVoxels], chapterIndex) => (
                    <View key={chapter} style={styles.chapterSection}>
                        <View style={styles.chapterHeader}>
                            <Text style={styles.chapterNumber}>
                                {String(chapterIndex + 1).padStart(2, '0')}
                            </Text>
                            <Text style={styles.chapterName}>{chapter.toUpperCase()}</Text>
                        </View>

                        <View style={styles.voxelRow}>
                            {chapterVoxels.map((voxel, idx) => {
                                const voxelStyle = getVoxelStyle(voxel);
                                return (
                                    <TouchableOpacity
                                        key={voxel.id}
                                        style={[
                                            styles.voxel,
                                            {
                                                backgroundColor: voxelStyle.backgroundColor,
                                                opacity: voxelStyle.opacity,
                                                borderColor: voxelStyle.borderColor,
                                            },
                                        ]}
                                        onPress={() => onConceptSelect?.(voxel)}
                                        activeOpacity={0.8}
                                    >
                                        {voxel.status === 'mastered' && (
                                            <Text style={styles.masteredIcon}>✓</Text>
                                        )}
                                        {voxel.status === 'decaying' && (
                                            <View style={styles.decayingBadge} />
                                        )}
                                    </TouchableOpacity>
                                );
                            })}
                        </View>
                    </View>
                ))}

                <View style={styles.bottomPadding} />
            </ScrollView>

            {/* Legend */}
            <View style={styles.legend}>
                <View style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: colors.accent }]} />
                    <Text style={styles.legendText}>MASTERED</Text>
                </View>
                <View style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: colors.foreground, opacity: 0.7 }]} />
                    <Text style={styles.legendText}>LEARNING</Text>
                </View>
                <View style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: colors.muted }]} />
                    <Text style={styles.legendText}>LOCKED</Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    loadingContainer: {
        flex: 1,
        backgroundColor: colors.background,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        fontFamily: typography.fontFamily,
        fontSize: typography.sizes.xs,
        fontWeight: typography.weights.bold,
        color: colors.textSecondary,
        letterSpacing: 2,
        marginTop: spacing[4],
    },
    header: {
        padding: spacing[5],
        paddingTop: spacing[12],
        borderBottomWidth: 4,
        borderBottomColor: colors.border,
    },
    sectionLabel: {
        fontFamily: typography.fontFamily,
        fontSize: typography.sizes.xs,
        fontWeight: typography.weights.bold,
        color: colors.accent,
        letterSpacing: 2,
        marginBottom: spacing[2],
    },
    heroTitle: {
        fontFamily: typography.fontFamily,
        fontSize: typography.sizes['5xl'],
        fontWeight: typography.weights.black,
        color: colors.foreground,
        letterSpacing: -2,
        lineHeight: typography.sizes['5xl'],
    },
    subjectTabs: {
        flexDirection: 'row',
        borderBottomWidth: 4,
        borderBottomColor: colors.border,
    },
    subjectTab: {
        flex: 1,
        paddingVertical: spacing[4],
        alignItems: 'center',
        backgroundColor: colors.background,
        borderRightWidth: 2,
        borderRightColor: colors.border,
    },
    subjectTabActive: {
        backgroundColor: colors.foreground,
    },
    subjectTabText: {
        fontFamily: typography.fontFamily,
        fontSize: typography.sizes.sm,
        fontWeight: typography.weights.black,
        color: colors.foreground,
        letterSpacing: 2,
    },
    subjectTabTextActive: {
        color: colors.textInverse,
    },
    statsBar: {
        flexDirection: 'row',
        borderBottomWidth: 2,
        borderBottomColor: colors.border,
        backgroundColor: colors.muted,
    },
    stat: {
        flex: 1,
        padding: spacing[3],
        alignItems: 'center',
        borderRightWidth: 1,
        borderRightColor: colors.border,
    },
    statValue: {
        fontFamily: typography.fontFamily,
        fontSize: typography.sizes['2xl'],
        fontWeight: typography.weights.black,
        color: colors.foreground,
    },
    statValueWarning: {
        color: colors.error,
    },
    statLabel: {
        fontFamily: typography.fontFamily,
        fontSize: typography.sizes.xs,
        fontWeight: typography.weights.bold,
        color: colors.textMuted,
        letterSpacing: 1,
    },
    scrollContainer: {
        flex: 1,
    },
    chapterSection: {
        borderBottomWidth: 2,
        borderBottomColor: colors.border,
    },
    chapterHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing[4],
        backgroundColor: colors.muted,
        gap: spacing[3],
    },
    chapterNumber: {
        fontFamily: typography.fontFamily,
        fontSize: typography.sizes.sm,
        fontWeight: typography.weights.bold,
        color: colors.accent,
    },
    chapterName: {
        fontFamily: typography.fontFamily,
        fontSize: typography.sizes.sm,
        fontWeight: typography.weights.bold,
        color: colors.foreground,
        letterSpacing: 1,
        flex: 1,
    },
    voxelRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        padding: spacing[3],
        gap: spacing[2],
    },
    voxel: {
        width: VOXEL_SIZE,
        height: VOXEL_SIZE,
        borderWidth: 2,
        justifyContent: 'center',
        alignItems: 'center',
    },
    masteredIcon: {
        color: colors.textInverse,
        fontSize: typography.sizes.lg,
        fontWeight: typography.weights.black,
    },
    decayingBadge: {
        position: 'absolute',
        top: 2,
        right: 2,
        width: 8,
        height: 8,
        backgroundColor: colors.error,
    },
    bottomPadding: {
        height: 100,
    },
    legend: {
        flexDirection: 'row',
        justifyContent: 'center',
        padding: spacing[3],
        backgroundColor: colors.background,
        borderTopWidth: 2,
        borderTopColor: colors.border,
        gap: spacing[5],
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing[2],
    },
    legendDot: {
        width: 12,
        height: 12,
    },
    legendText: {
        fontFamily: typography.fontFamily,
        fontSize: typography.sizes.xs,
        fontWeight: typography.weights.bold,
        color: colors.textSecondary,
        letterSpacing: 1,
    },
});
