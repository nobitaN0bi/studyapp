import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { Voxel } from '../services/mock';

const { width } = Dimensions.get('window');

// Isometric Constants
const BLOCK_SIZE = 60;
const EXTRUDE_HEIGHT = 20; // Height of the side faces
const Y_SPACING = BLOCK_SIZE * 0.8;
const X_OFFSET_FACTOR = BLOCK_SIZE * 1.5;

interface VoxelProps {
    voxel: Voxel;
    onPress: (voxel: Voxel) => void;
    index: number;
}

const formatChapterTitle = (title: string | undefined) => {
    if (!title) return 'Unknown';
    return title.length > 20 ? title.substring(0, 18) + '..' : title;
};

const Cube = ({ voxel, onPress, index }: VoxelProps) => {
    // Colors
    let baseColor = '#CCCCCC';
    let topColor = '#E6E6E6';
    let sideColor = '#999999';

    if (voxel.status === 'mastered') {
        baseColor = '#000000';
        topColor = '#333333';
        sideColor = '#1A1A1A';
    } else if (voxel.status === 'decaying') {
        baseColor = '#FF3000';
        topColor = '#FF5733';
        sideColor = '#991D00';
    } else if (voxel.status === 'unlocked') {
        baseColor = '#FFFFFF';
        topColor = '#FFFFFF';
        sideColor = '#CCCCCC';
    }

    // Grid layout: Zigzag pattern
    // 0: left, 1: right, 2: left, 3: right etc.
    // Normalized to center
    // If index is even, move left. Odd, move right.
    const isRight = index % 2 !== 0;
    const offsetX = isRight ? X_OFFSET_FACTOR / 2 : -X_OFFSET_FACTOR / 2;
    const offsetY = index * Y_SPACING;

    return (
        <TouchableOpacity
            onPress={() => onPress(voxel)}
            activeOpacity={0.9}
            style={[
                styles.cubeContainer,
                {
                    left: width / 2 + offsetX - BLOCK_SIZE / 2,
                    top: offsetY + 60, // Added padding top
                    zIndex: index + 10,
                }
            ]}
        >
            {/* Top Face (Diamond) */}
            <View style={[styles.topFace, { backgroundColor: topColor }]}>
                <Text style={[styles.voxelLabel, voxel.status === 'mastered' ? styles.textWhite : styles.textBlack]}>
                    {String(index + 1).padStart(2, '0')}
                </Text>
            </View>

            {/* Side Face (Thickness) */}
            <View style={[styles.sideFace, { backgroundColor: sideColor }]} />

            {/* Front Face (Thickness) */}
            <View style={[styles.frontFace, { backgroundColor: baseColor }]} />

            {/* Label below */}
            <View style={styles.labelContainer}>
                <Text style={styles.chapterLabel} numberOfLines={1}>
                    {formatChapterTitle((voxel as any).topic || voxel.chapter)}
                </Text>
            </View>
        </TouchableOpacity>
    );
};

const PathConnector = ({ index, total }: { index: number, total: number }) => {
    if (index >= total - 1) return null;

    const isRight = index % 2 !== 0;
    const startX = isRight ? X_OFFSET_FACTOR / 2 : -X_OFFSET_FACTOR / 2;
    const startY = index * Y_SPACING;

    const nextRight = (index + 1) % 2 !== 0;
    const endX = nextRight ? X_OFFSET_FACTOR / 2 : -X_OFFSET_FACTOR / 2;
    // const endY = (index + 1) * Y_SPACING;

    // Calculate center points relative to screen center
    // Cube center is roughly at (left + BLOCK_SIZE/2, top + BLOCK_SIZE/2)
    // We want to connect the BOTTOM of current to TOP of next

    // Simplification: rotate a view
    // Delta X = endX - startX
    // Delta Y = Y_SPACING

    // If moving Left -> Right (Even -> Odd): Delta X is positive
    // If moving Right -> Left (Odd -> Even): Delta X is negative

    // Length calculation
    const dx = endX - startX;
    const dy = Y_SPACING;
    const length = Math.sqrt(dx * dx + dy * dy);
    const angle = Math.atan2(dy, dx) * (180 / Math.PI);

    return (
        <View
            style={[
                styles.connectorLine,
                {
                    width: length,
                    left: width / 2 + startX, // Start from current center X
                    top: startY + 60 + BLOCK_SIZE / 2, // Start from current center Y
                    transform: [
                        { translateX: -length / 2 + dx / 2 }, // Adjust pivot
                        { translateY: dy / 2 },
                        { rotate: `${angle}deg` }
                    ]
                }
            ]}
        >
            <View style={styles.pathDot} />
            <View style={styles.pathDot} />
            <View style={styles.pathDot} />
        </View>
    );
};

interface VoxelMapProps {
    voxels: Voxel[];
    onSelectVoxel: (voxel: Voxel) => void;
}

export const VoxelMapV2 = ({ voxels, onSelectVoxel }: VoxelMapProps) => {
    return (
        <ScrollView
            contentContainerStyle={[styles.mapContent, { height: Math.max(800, voxels.length * Y_SPACING + 200) }]}
            showsVerticalScrollIndicator={false}
        >
            <View style={styles.gridContainer}>
                {/* Background Grid Lines for aesthetic */}
                <View style={styles.gridLines}>
                    {Array.from({ length: 40 }).map((_, i) => (
                        <View key={i} style={[styles.gridLine, { top: i * 40 }]} />
                    ))}
                </View>

                {/* Path Connectors (Rendered first to be behind) */}
                {voxels.map((_, index) => (
                    <PathConnector key={`path-${index}`} index={index} total={voxels.length} />
                ))}

                {/* Voxels */}
                {voxels.map((voxel, index) => (
                    <Cube
                        key={voxel.id}
                        voxel={voxel}
                        index={index}
                        onPress={onSelectVoxel}
                    />
                ))}
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    mapContent: {
        flexGrow: 1,
        backgroundColor: '#F2F2F2',
    },
    gridContainer: {
        flex: 1,
        position: 'relative',
        minHeight: '100%',
    },
    gridLines: {
        ...StyleSheet.absoluteFillObject,
        opacity: 0.1,
    },
    gridLine: {
        position: 'absolute',
        left: 0,
        right: 0,
        height: 1,
        backgroundColor: '#000000',
    },
    cubeContainer: {
        position: 'absolute',
        width: BLOCK_SIZE,
        height: BLOCK_SIZE + 20,
        alignItems: 'center',
    },
    topFace: {
        width: BLOCK_SIZE,
        height: BLOCK_SIZE,
        transform: [{ rotate: '45deg' }, { scaleY: 0.5 }],
        borderRadius: 4,
        zIndex: 10,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.1)',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    sideFace: {
        position: 'absolute',
        top: BLOCK_SIZE / 2,
        right: 0,
        width: BLOCK_SIZE / 2,
        height: EXTRUDE_HEIGHT,
        transform: [{ skewY: '-26.5deg' }],
        zIndex: 5,
        borderRightWidth: 1,
        borderBottomWidth: 1,
        borderColor: 'rgba(0,0,0,0.2)',
    },
    frontFace: {
        position: 'absolute',
        top: BLOCK_SIZE / 2,
        left: 0,
        width: BLOCK_SIZE / 2,
        height: EXTRUDE_HEIGHT,
        transform: [{ skewY: '26.5deg' }],
        zIndex: 6,
        borderLeftWidth: 1,
        borderBottomWidth: 1,
        borderColor: 'rgba(0,0,0,0.2)',
    },
    voxelLabel: {
        fontSize: 12,
        fontWeight: 'bold',
        transform: [{ scaleY: 2 }, { rotate: '-45deg' }], // Counteract
    },
    labelContainer: {
        position: 'absolute',
        bottom: -24,
        alignItems: 'center',
        zIndex: 20,
    },
    chapterLabel: {
        fontSize: 10,
        textAlign: 'center',
        fontWeight: '700',
        color: '#666666',
        backgroundColor: 'rgba(255,255,255,0.9)',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    textWhite: { color: '#FFF' },
    textBlack: { color: '#000' },
    connectorLine: {
        position: 'absolute',
        height: 4, // Thickness
        backgroundColor: 'transparent',
        borderBottomWidth: 2,
        borderBottomColor: '#ccc',
        borderStyle: 'dashed',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 10,
        zIndex: 1,
    },
    pathDot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: '#ccc',
    }
});
