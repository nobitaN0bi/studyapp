/**
 * AgentView - Streaming Agent Thought Display
 * ===========================================
 * Displays the mock agent's "thinking" process in real-time via SSE streaming.
 * Shows stages: Ingest → Vision → Retrieval → Reasoning → Response
 */

import React, { useEffect, useState, useRef, useCallback } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    Animated,
    Dimensions,
} from 'react-native';
import { colors, typography, spacing, borders } from '../theme/swiss';
import mockService, { AgentThought, AgentResult } from '../services/mock';
import { Button } from './ui';
import { api } from '../services/api';
import { Ionicons } from '@expo/vector-icons';

const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000';

interface AgentViewProps {
    onClose: () => void;
    imageUri?: string;
    questionText?: string;
}

const STAGE_LABELS: Record<string, string> = {
    ingest: '01. INGEST',
    vision: '02. VISION',
    retrieval: '03. RETRIEVAL',
    reasoning: '04. REASONING',
    error: '!! ERROR',
};

const STAGE_COLORS: Record<string, string> = {
    ingest: '#666666',
    vision: '#333333',
    retrieval: colors.accent,
    reasoning: colors.foreground,
    error: colors.error,
};

export default function AgentView({ onClose, imageUri, questionText }: AgentViewProps) {
    const [thoughts, setThoughts] = useState<AgentThought[]>([]);
    const [result, setResult] = useState<AgentResult | null>(null);
    const [status, setStatus] = useState<'connecting' | 'thinking' | 'done'>('connecting');
    const [currentStage, setCurrentStage] = useState<string>('');
    const scrollViewRef = useRef<ScrollView>(null);
    const pulseAnim = useRef(new Animated.Value(0)).current;

    // Pulse animation for thinking indicator
    useEffect(() => {
        if (status === 'thinking') {
            Animated.loop(
                Animated.sequence([
                    Animated.timing(pulseAnim, {
                        toValue: 1,
                        duration: 500,
                        useNativeDriver: true,
                    }),
                    Animated.timing(pulseAnim, {
                        toValue: 0,
                        duration: 500,
                        useNativeDriver: true,
                    }),
                ])
            ).start();
        }
    }, [status]);

    // Connect to real SSE backend with fallback to mock
    const connectToAgent = useCallback(async () => {
        let active = true;
        setStatus('thinking');

        const input = questionText || 'Integration problem detected';

        try {
            // Try real SSE connection
            const response = await fetch(`${API_URL}/api/v1/agent/solve`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    image_base64: imageUri,
                    text: input,
                }),
            });

            if (response.ok && response.body) {
                const reader = response.body.getReader();
                const decoder = new TextDecoder();
                let buffer = '';

                while (active) {
                    const { done, value } = await reader.read();
                    if (done) break;

                    buffer += decoder.decode(value, { stream: true });
                    const lines = buffer.split('\n');
                    buffer = lines.pop() || '';

                    for (const line of lines) {
                        if (line.startsWith('data: ')) {
                            try {
                                const data = JSON.parse(line.slice(6));
                                if (data.stage) {
                                    setThoughts(prev => [...prev, {
                                        stage: data.stage,
                                        content: data.content,
                                        timestamp: Date.now()
                                    }]);
                                    setCurrentStage(data.stage);
                                } else if (data.content && data.type) {
                                    setResult({
                                        type: data.type,
                                        content: data.content,
                                        relatedConcepts: data.related_concepts || [],
                                        action: data.action,
                                    });
                                }
                            } catch (e) {
                                // Skip malformed JSON
                            }
                        }
                    }
                }

                if (active && !result) {
                    setResult(mockService.getAgentResult());
                }
                setStatus('done');
                return;
            }
        } catch (e) {
            console.log('SSE failed, using mock:', e);
        }

        // Fallback: Mock streaming for guaranteed visual effect
        for await (const thought of mockService.getAgentStream(input)) {
            if (!active) return;
            setThoughts(prev => [...prev, thought]);
            setCurrentStage(thought.stage);
            scrollViewRef.current?.scrollToEnd({ animated: true });
        }

        if (active) {
            setResult(mockService.getAgentResult());
            setStatus('done');
        }

        return () => { active = false; };
    }, [imageUri, questionText, result]);

    useEffect(() => {
        connectToAgent();
    }, [connectToAgent]);

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.sectionLabel}>03. AGENT</Text>
                    <Text style={styles.heroTitle}>THINKING</Text>
                </View>
                <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                    <Text style={styles.closeButtonText}>×</Text>
                </TouchableOpacity>
            </View>

            {/* Status Bar */}
            <View style={styles.statusBar}>
                <Animated.View
                    style={[
                        styles.statusDot,
                        {
                            backgroundColor: status === 'done' ? colors.foreground : colors.accent,
                            opacity: status === 'thinking' ? pulseAnim : 1,
                        }
                    ]}
                />
                <Text style={styles.statusText}>
                    {status === 'connecting' && 'CONNECTING...'}
                    {status === 'thinking' && `${STAGE_LABELS[currentStage] || 'PROCESSING'}...`}
                    {status === 'done' && 'COMPLETE'}
                </Text>
            </View>

            {/* Thought Stream */}
            <ScrollView
                ref={scrollViewRef}
                style={styles.thoughtStream}
                onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
                showsVerticalScrollIndicator={false}
            >
                {thoughts.map((thought, index) => (
                    <View
                        key={index}
                        style={[
                            styles.thoughtItem,
                            { borderLeftColor: STAGE_COLORS[thought.stage] || colors.border }
                        ]}
                    >
                        <Text style={[
                            styles.thoughtStage,
                            { color: STAGE_COLORS[thought.stage] || colors.textMuted }
                        ]}>
                            {STAGE_LABELS[thought.stage] || thought.stage.toUpperCase()}
                        </Text>
                        <Text style={styles.thoughtContent}>{thought.content}</Text>
                    </View>
                ))}

                {status === 'thinking' && (
                    <View style={styles.thinkingIndicator}>
                        <Animated.Text style={[styles.thinkingDots, { opacity: pulseAnim }]}>
                            ● ● ●
                        </Animated.Text>
                    </View>
                )}

                {/* Result Section */}
                {result && (
                    <View style={styles.resultContainer}>
                        <View style={styles.resultHeader}>
                            <Text style={styles.resultLabel}>SUGGESTION</Text>
                        </View>
                        <View style={styles.resultContent}>
                            <Text style={styles.resultText}>{result.content}</Text>
                        </View>

                        {/* Related Concepts */}
                        {result.relatedConcepts.length > 0 && (
                            <View style={styles.conceptsSection}>
                                <Text style={styles.conceptsLabel}>RELATED CONCEPTS</Text>
                                <View style={styles.conceptTags}>
                                    {result.relatedConcepts.map((concept, index) => (
                                        <View key={index} style={styles.conceptTag}>
                                            <Text style={styles.conceptTagText}>{concept}</Text>
                                        </View>
                                    ))}
                                </View>
                            </View>
                        )}

                        {/* Action Button */}
                        {result.action && (
                            <View style={styles.actionSection}>
                                <View style={styles.actionBadge}>
                                    <Text style={styles.actionLabel}>NEXT STEP</Text>
                                    <Text style={styles.actionText}>{result.action}</Text>
                                </View>
                            </View>
                        )}
                    </View>
                )}

                <View style={styles.bottomPadding} />
            </ScrollView>

            {/* Footer Actions */}
            {status === 'done' && (
                <View style={styles.footer}>
                    <View style={styles.footerButtons}>
                        <TouchableOpacity
                            style={styles.shareButton}
                            onPress={() => {
                                // Real implementation would open a picker. 
                                // For now, we simulate sharing to 'conv_1' (Arjun)
                                api.sendMessage({
                                    sender_id: 'mock_user_001',
                                    recipient_id: 'conv_1',
                                    content: result?.content.substring(0, 100) + '...',
                                    message_type: 'asset',
                                    asset_id: 'q1' // Mock asset ID
                                });
                                alert('Shared finding with Arjun!');
                            }}
                        >
                            <Ionicons name="share-social" size={20} color="#000" />
                            <Text style={styles.shareButtonText}>SHARE FINDING</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.gotItButton} onPress={onClose}>
                            <Text style={styles.gotItText}>GOT IT</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    // ... container, header, statusBar, thoughtStream, resultContainer etc.
    footerButtons: {
        flexDirection: 'row',
        gap: 12,
    },
    shareButton: {
        flex: 1,
        flexDirection: 'row',
        backgroundColor: '#FFF',
        borderWidth: 3,
        borderColor: '#000',
        paddingVertical: 14,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    shareButtonText: {
        fontSize: 12,
        fontWeight: '900',
        letterSpacing: 1,
        color: '#000',
    },
    gotItButton: {
        flex: 1,
        backgroundColor: '#000',
        paddingVertical: 14,
        justifyContent: 'center',
        alignItems: 'center',
    },
    gotItText: {
        color: '#FFF',
        fontSize: 12,
        fontWeight: '900',
        letterSpacing: 2,
    },
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        padding: spacing[5],
        paddingTop: spacing[12],
        borderBottomWidth: borders.thick,
        borderBottomColor: colors.border,
    },
    sectionLabel: {
        fontFamily: typography.fontFamily,
        fontSize: typography.sizes.xs,
        fontWeight: typography.weights.bold,
        color: colors.accent,
        letterSpacing: 2,
        marginBottom: spacing[1],
    },
    heroTitle: {
        fontFamily: typography.fontFamily,
        fontSize: typography.sizes['4xl'],
        fontWeight: typography.weights.black,
        color: colors.foreground,
        letterSpacing: -1,
    },
    closeButton: {
        width: 44,
        height: 44,
        backgroundColor: colors.foreground,
        justifyContent: 'center',
        alignItems: 'center',
    },
    closeButtonText: {
        color: colors.textInverse,
        fontSize: 24,
        fontWeight: typography.weights.regular,
    },
    statusBar: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing[4],
        backgroundColor: colors.muted,
        gap: spacing[3],
        borderBottomWidth: borders.default,
        borderBottomColor: colors.border,
    },
    statusDot: {
        width: 12,
        height: 12,
    },
    statusText: {
        fontFamily: typography.fontFamily,
        fontSize: typography.sizes.sm,
        fontWeight: typography.weights.bold,
        color: colors.textSecondary,
        letterSpacing: 1,
    },
    thoughtStream: {
        flex: 1,
        padding: spacing[4],
    },
    thoughtItem: {
        marginBottom: spacing[4],
        paddingLeft: spacing[4],
        borderLeftWidth: borders.default,
    },
    thoughtStage: {
        fontFamily: typography.fontFamily,
        fontSize: typography.sizes.xs,
        fontWeight: typography.weights.bold,
        letterSpacing: 2,
        marginBottom: spacing[1],
    },
    thoughtContent: {
        fontFamily: typography.fontFamily,
        fontSize: typography.sizes.lg,
        fontWeight: typography.weights.medium,
        color: colors.textPrimary,
        lineHeight: 24,
    },
    thinkingIndicator: {
        paddingVertical: spacing[4],
        alignItems: 'center',
    },
    thinkingDots: {
        fontSize: typography.sizes.lg,
        color: colors.accent,
        letterSpacing: 4,
    },
    resultContainer: {
        marginTop: spacing[6],
        borderWidth: borders.thick,
        borderColor: colors.border,
    },
    resultHeader: {
        backgroundColor: colors.foreground,
        padding: spacing[4],
    },
    resultLabel: {
        fontFamily: typography.fontFamily,
        fontSize: typography.sizes.sm,
        fontWeight: typography.weights.black,
        color: colors.textInverse,
        letterSpacing: 2,
    },
    resultContent: {
        padding: spacing[5],
    },
    resultText: {
        fontFamily: typography.fontFamily,
        fontSize: typography.sizes.lg,
        fontWeight: typography.weights.medium,
        color: colors.textPrimary,
        lineHeight: 26,
    },
    conceptsSection: {
        padding: spacing[4],
        borderTopWidth: borders.thin,
        borderTopColor: colors.border,
    },
    conceptsLabel: {
        fontFamily: typography.fontFamily,
        fontSize: typography.sizes.xs,
        fontWeight: typography.weights.bold,
        color: colors.textMuted,
        letterSpacing: 2,
        marginBottom: spacing[3],
    },
    conceptTags: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing[2],
    },
    conceptTag: {
        backgroundColor: colors.muted,
        paddingVertical: spacing[2],
        paddingHorizontal: spacing[3],
        borderWidth: borders.thin,
        borderColor: colors.border,
    },
    conceptTagText: {
        fontFamily: typography.fontFamily,
        fontSize: typography.sizes.xs,
        fontWeight: typography.weights.semibold,
        color: colors.textPrimary,
    },
    actionSection: {
        padding: spacing[4],
        borderTopWidth: borders.thin,
        borderTopColor: colors.border,
    },
    actionBadge: {
        backgroundColor: colors.accent,
        padding: spacing[4],
        borderWidth: borders.default,
        borderColor: colors.border,
    },
    actionLabel: {
        fontFamily: typography.fontFamily,
        fontSize: typography.sizes.xs,
        fontWeight: typography.weights.bold,
        color: colors.textInverse,
        letterSpacing: 2,
        marginBottom: spacing[2],
        opacity: 0.8,
    },
    actionText: {
        fontFamily: typography.fontFamily,
        fontSize: typography.sizes.lg,
        fontWeight: typography.weights.black,
        color: colors.textInverse,
    },
    bottomPadding: {
        height: 100,
    },
    footer: {
        padding: spacing[5],
        borderTopWidth: borders.thick,
        borderTopColor: colors.border,
    },
});
