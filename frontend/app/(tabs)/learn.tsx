import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
    ActivityIndicator,
    Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '../../store/useStore';
import { api } from '../../services/api';
import { VoxelMapV2 } from '../../components/VoxelMapV2';
import { Voxel } from '../../services/mock';

// ...

export default function LearnScreen() {
    const { user } = useStore();
    const [selectedSubject, setSelectedSubject] = useState('Mathematics');
    const [voxels, setVoxels] = useState<Voxel[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedVoxel, setSelectedVoxel] = useState<Voxel | null>(null);
    const [mapMode, setMapMode] = useState<'voxel' | 'list'>('voxel'); // Default to V2

    const subjects = [
        { name: 'Mathematics', short: 'MATH', color: '#FF3000' },
        { name: 'Physics', short: 'PHYS', color: '#000000' },
        { name: 'Chemistry', short: 'CHEM', color: '#666666' },
    ];

    useEffect(() => {
        fetchConcepts();
    }, [selectedSubject]);

    const fetchConcepts = async () => {
        setLoading(true);
        try {
            // Ensure data is ready
            await api.seedConcepts();
            const data = await api.getKnowledgeMap(selectedSubject, user?.id);
            setVoxels(data);
        } catch (error) {
            console.error('Error fetching concepts:', error);
        } finally {
            setLoading(false);
        }
    };

    // ... (keep getMasteryStyle if needed, or remove)

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <View>
                        <Text style={styles.sectionLabel}>04. KNOWLEDGE</Text>
                        <Text style={styles.heroTitle}>THE{"\n"}MAP</Text>
                    </View>
                    <TouchableOpacity onPress={() => setMapMode(m => m === 'voxel' ? 'list' : 'voxel')} style={styles.modeToggle}>
                        <Text style={styles.modeText}>{mapMode === 'voxel' ? '2D VIEW' : '3D VIEW'}</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Subject Selector */}
            <View style={styles.subjectContainer}>
                {subjects.map((subject) => (
                    <TouchableOpacity
                        key={subject.name}
                        style={[
                            styles.subjectTab,
                            selectedSubject === subject.name && styles.subjectTabActive,
                            selectedSubject === subject.name && { backgroundColor: subject.color },
                        ]}
                        onPress={() => setSelectedSubject(subject.name)}
                    >
                        <Text
                            style={[
                                styles.subjectText,
                                selectedSubject === subject.name && styles.subjectTextActive,
                            ]}
                        >
                            {subject.short}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Legend - Only show in list mode? Or always? Always is good context. */}
            <View style={styles.legend}>
                <View style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: '#000000' }]} />
                    <Text style={styles.legendText}>MASTERED</Text>
                </View>
                <View style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: '#FF3000' }]} />
                    <Text style={styles.legendText}>LEARNING</Text>
                </View>
                <View style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: '#FFFFFF', borderWidth: 1 }]} />
                    <Text style={styles.legendText}>OPEN</Text>
                </View>
            </View>

            {/* Knowledge Map */}
            {loading ? (
                <ActivityIndicator size="large" color="#000000" style={styles.loader} />
            ) : mapMode === 'voxel' ? (
                <VoxelMapV2 voxels={voxels} onSelectVoxel={setSelectedVoxel} />
            ) : (
                <ScrollView style={styles.mapContainer}>
                    {/* Legacy List View Fallback */}
                    {voxels.map((voxel, index) => (
                        <TouchableOpacity key={voxel.id} style={styles.listItem} onPress={() => setSelectedVoxel(voxel)}>
                            <Text style={styles.listNumber}>{String(index + 1).padStart(2, '0')}</Text>
                            <Text style={styles.listTitle}>{voxel.chapter}</Text>
                            <Text style={styles.listStatus}>{voxel.status}</Text>
                        </TouchableOpacity>
                    ))}
                    <View style={styles.bottomPadding} />
                </ScrollView>
            )}

            {/* Concept Detail Modal */}
            <Modal
                visible={!!selectedVoxel}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setSelectedVoxel(null)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <TouchableOpacity
                            style={styles.closeButton}
                            onPress={() => setSelectedVoxel(null)}
                        >
                            <Text style={styles.closeText}>×</Text>
                        </TouchableOpacity>

                        <Text style={styles.modalLabel}>
                            {selectedVoxel?.subject.toUpperCase()}
                        </Text>
                        <Text style={styles.modalTitle}>
                            {selectedVoxel?.chapter.toUpperCase()}
                        </Text>

                        <View style={styles.masterySection}>
                            <Text style={styles.masteryLabel}>MASTERY LEVEL</Text>
                            <View style={styles.masteryBar}>
                                <View
                                    style={[
                                        styles.masteryProgress,
                                        { width: `${(selectedVoxel?.mastery || 0) * 100}%` },
                                    ]}
                                />
                            </View>
                            <Text style={styles.masteryValue}>
                                {Math.round((selectedVoxel?.mastery || 0) * 100)}%
                            </Text>
                        </View>

                        <View style={styles.modalActions}>
                            <TouchableOpacity style={styles.actionButton}>
                                <Text style={styles.actionText}>PRACTICE</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.actionButtonOutline}>
                                <Text style={styles.actionTextOutline}>LEARN</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 24,
        borderBottomWidth: 4,
        borderBottomColor: '#000000',
    },
    sectionLabel: {
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 2,
        color: '#FF3000',
        marginBottom: 12,
    },
    heroTitle: {
        fontSize: 42,
        fontWeight: '900',
        color: '#000000',
        letterSpacing: -2,
        lineHeight: 42,
    },
    modeToggle: {
        padding: 8,
        borderWidth: 2,
        borderColor: '#000',
        borderRadius: 4,
    },
    modeText: {
        fontWeight: 'bold',
        fontSize: 12,
    },
    subjectContainer: {
        flexDirection: 'row',
        borderBottomWidth: 4,
        borderBottomColor: '#000000',
    },
    subjectTab: {
        flex: 1,
        paddingVertical: 16,
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRightWidth: 2,
        borderRightColor: '#000000',
    },
    subjectTabActive: {
        backgroundColor: '#000000',
    },
    subjectText: {
        fontSize: 14,
        fontWeight: '900',
        letterSpacing: 2,
        color: '#000000',
    },
    subjectTextActive: {
        color: '#FFFFFF',
    },
    legend: {
        flexDirection: 'row',
        justifyContent: 'center',
        paddingVertical: 12,
        gap: 20,
        borderBottomWidth: 2,
        borderBottomColor: '#000000',
        backgroundColor: '#F2F2F2',
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    legendDot: {
        width: 12,
        height: 12,
    },
    legendText: {
        fontSize: 9,
        fontWeight: '700',
        letterSpacing: 1,
        color: '#666666',
    },
    mapContainer: {
        flex: 1,
    },
    loader: {
        marginTop: 60,
    },
    listItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#E0E0E0',
    },
    listNumber: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#FF3000',
        width: 40,
    },
    listTitle: {
        flex: 1,
        fontSize: 14,
        fontWeight: '600',
    },
    listStatus: {
        fontSize: 10,
        color: '#999',
        textTransform: 'uppercase',
    },
    bottomPadding: {
        height: 120,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.8)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: '#FFFFFF',
        padding: 24,
        paddingBottom: 48,
        borderTopWidth: 4,
        borderTopColor: '#000000',
    },
    closeButton: {
        position: 'absolute',
        top: 16,
        right: 16,
        width: 40,
        height: 40,
        backgroundColor: '#000000',
        justifyContent: 'center',
        alignItems: 'center',
    },
    closeText: {
        color: '#FFFFFF',
        fontSize: 24,
        fontWeight: '300',
    },
    modalLabel: {
        fontSize: 11,
        fontWeight: '700',
        letterSpacing: 2,
        color: '#FF3000',
        marginBottom: 8,
    },
    modalTitle: {
        fontSize: 32,
        fontWeight: '900',
        color: '#000000',
        letterSpacing: -1,
        lineHeight: 36,
    },
    masterySection: {
        marginTop: 32,
    },
    masteryLabel: {
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 2,
        color: '#666666',
        marginBottom: 8,
    },
    masteryBar: {
        height: 8,
        backgroundColor: '#F2F2F2',
        borderWidth: 2,
        borderColor: '#000000',
    },
    masteryProgress: {
        height: '100%',
        backgroundColor: '#000000',
    },
    masteryValue: {
        fontSize: 48,
        fontWeight: '900',
        color: '#000000',
        marginTop: 8,
        letterSpacing: -2,
    },
    modalActions: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 32,
    },
    actionButton: {
        flex: 1,
        backgroundColor: '#FF3000',
        paddingVertical: 16,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#000000',
    },
    actionText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '700',
        letterSpacing: 1,
    },
    actionButtonOutline: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        paddingVertical: 16,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#000000',
    },
    actionTextOutline: {
        color: '#000000',
        fontSize: 14,
        fontWeight: '700',
        letterSpacing: 1,
    },
});
