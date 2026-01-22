import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    ScrollView,
    TouchableOpacity,
    ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { api } from '../../services/api';

interface SearchResult {
    questions: any[];
    concepts: any[];
}

export default function SearchScreen() {
    const router = useRouter();
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<SearchResult | null>(null);
    const [loading, setLoading] = useState(false);

    const quickSearches = [
        'QUADRATIC EQUATIONS',
        'LAWS OF MOTION',
        'CHEMICAL BONDING',
        'INTEGRATION',
    ];

    const handleSearch = async (searchQuery?: string) => {
        const q = searchQuery || query;
        if (!q.trim()) return;

        setLoading(true);
        try {
            const data = await api.search(q);
            setResults(data);
        } catch (error) {
            console.error('Search error:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.sectionLabel}>02. SEARCH</Text>
                <Text style={styles.heroTitle}>FIND{"\n"}CONCEPTS</Text>
            </View>

            {/* Search Bar */}
            <View style={styles.searchContainer}>
                <TextInput
                    style={styles.searchInput}
                    placeholder="TYPE TO SEARCH..."
                    placeholderTextColor="#999999"
                    value={query}
                    onChangeText={setQuery}
                    onSubmitEditing={() => handleSearch()}
                    returnKeyType="search"
                    autoCapitalize="characters"
                />
                <TouchableOpacity
                    style={styles.searchButton}
                    onPress={() => handleSearch()}
                >
                    <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
                </TouchableOpacity>
            </View>

            <ScrollView style={styles.content}>
                {loading ? (
                    <ActivityIndicator size="large" color="#000000" style={styles.loader} />
                ) : results ? (
                    <>
                        {/* Concepts Results */}
                        {results.concepts.length > 0 && (
                            <View style={styles.section}>
                                <Text style={styles.resultLabel}>CONCEPTS</Text>
                                {results.concepts.map((concept: any, index: number) => (
                                    <TouchableOpacity
                                        key={concept.id}
                                        style={styles.resultCard}
                                    >
                                        <View style={styles.resultNumber}>
                                            <Text style={styles.numberText}>
                                                {String(index + 1).padStart(2, '0')}
                                            </Text>
                                        </View>
                                        <View style={styles.resultInfo}>
                                            <Text style={styles.resultTitle}>{concept.name.toUpperCase()}</Text>
                                            <Text style={styles.resultMeta}>
                                                {concept.chapter.toUpperCase()} — {concept.subject.toUpperCase()}
                                            </Text>
                                        </View>
                                        <Ionicons name="arrow-forward" size={16} color="#000000" />
                                    </TouchableOpacity>
                                ))}
                            </View>
                        )}

                        {/* Questions Results */}
                        {results.questions.length > 0 && (
                            <View style={styles.section}>
                                <Text style={styles.resultLabel}>QUESTIONS</Text>
                                {results.questions.map((question: any, index: number) => (
                                    <TouchableOpacity
                                        key={question.id}
                                        style={styles.resultCard}
                                        onPress={() => router.push(`/question/${question.id}`)}
                                    >
                                        <View style={[
                                            styles.resultIndicator,
                                            question.subject === 'Mathematics' && styles.indicatorMath,
                                            question.subject === 'Physics' && styles.indicatorPhysics,
                                            question.subject === 'Chemistry' && styles.indicatorChem,
                                        ]} />
                                        <View style={styles.resultInfo}>
                                            <Text style={styles.resultTitle} numberOfLines={1}>
                                                {question.title.toUpperCase()}
                                            </Text>
                                            <Text style={styles.resultMeta}>
                                                {question.chapter.toUpperCase()}
                                            </Text>
                                        </View>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        )}

                        {results.concepts.length === 0 && results.questions.length === 0 && (
                            <View style={styles.noResults}>
                                <Text style={styles.noResultsNumber}>00</Text>
                                <Text style={styles.noResultsText}>NO RESULTS FOUND</Text>
                            </View>
                        )}
                    </>
                ) : (
                    <>
                        {/* Quick Searches */}
                        <View style={styles.section}>
                            <Text style={styles.resultLabel}>QUICK SEARCH</Text>
                            {quickSearches.map((term, index) => (
                                <TouchableOpacity
                                    key={index}
                                    style={styles.quickItem}
                                    onPress={() => {
                                        setQuery(term);
                                        handleSearch(term);
                                    }}
                                >
                                    <Text style={styles.quickNumber}>
                                        {String(index + 1).padStart(2, '0')}
                                    </Text>
                                    <Text style={styles.quickText}>{term}</Text>
                                    <Ionicons name="arrow-forward" size={14} color="#999999" />
                                </TouchableOpacity>
                            ))}
                        </View>

                        {/* Subject Categories */}
                        <View style={styles.section}>
                            <Text style={styles.resultLabel}>BY SUBJECT</Text>
                            <View style={styles.subjectGrid}>
                                {[
                                    { name: 'MATH', full: 'Mathematics', color: '#FF3000' },
                                    { name: 'PHYS', full: 'Physics', color: '#000000' },
                                    { name: 'CHEM', full: 'Chemistry', color: '#666666' },
                                ].map((subject) => (
                                    <TouchableOpacity
                                        key={subject.name}
                                        style={[styles.subjectCard, { borderColor: subject.color }]}
                                        onPress={() => {
                                            setQuery(subject.full);
                                            handleSearch(subject.full);
                                        }}
                                    >
                                        <Text style={[styles.subjectName, { color: subject.color }]}>
                                            {subject.name}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>
                    </>
                )}

                <View style={styles.bottomPadding} />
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
    searchContainer: {
        flexDirection: 'row',
        borderBottomWidth: 4,
        borderBottomColor: '#000000',
    },
    searchInput: {
        flex: 1,
        paddingHorizontal: 20,
        paddingVertical: 16,
        fontSize: 14,
        fontWeight: '700',
        letterSpacing: 1,
        color: '#000000',
    },
    searchButton: {
        width: 56,
        backgroundColor: '#000000',
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        flex: 1,
    },
    loader: {
        marginTop: 60,
    },
    section: {
        padding: 20,
        borderBottomWidth: 2,
        borderBottomColor: '#000000',
    },
    resultLabel: {
        fontSize: 11,
        fontWeight: '700',
        letterSpacing: 2,
        color: '#FF3000',
        marginBottom: 16,
    },
    resultCard: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E5E5',
        gap: 16,
    },
    resultNumber: {
        width: 40,
        height: 40,
        backgroundColor: '#F2F2F2',
        justifyContent: 'center',
        alignItems: 'center',
    },
    numberText: {
        fontSize: 14,
        fontWeight: '900',
        color: '#000000',
    },
    resultIndicator: {
        width: 4,
        height: 40,
        backgroundColor: '#E5E5E5',
    },
    indicatorMath: {
        backgroundColor: '#FF3000',
    },
    indicatorPhysics: {
        backgroundColor: '#000000',
    },
    indicatorChem: {
        backgroundColor: '#666666',
    },
    resultInfo: {
        flex: 1,
    },
    resultTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: '#000000',
        letterSpacing: 0.5,
    },
    resultMeta: {
        fontSize: 10,
        fontWeight: '600',
        color: '#999999',
        letterSpacing: 1,
        marginTop: 4,
    },
    noResults: {
        alignItems: 'center',
        paddingVertical: 60,
    },
    noResultsNumber: {
        fontSize: 100,
        fontWeight: '900',
        color: '#F2F2F2',
        letterSpacing: -6,
    },
    noResultsText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#000000',
        letterSpacing: 1,
        marginTop: -10,
    },
    quickItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E5E5',
        gap: 16,
    },
    quickNumber: {
        fontSize: 12,
        fontWeight: '700',
        color: '#999999',
        letterSpacing: 1,
    },
    quickText: {
        flex: 1,
        fontSize: 14,
        fontWeight: '600',
        color: '#000000',
        letterSpacing: 0.5,
    },
    subjectGrid: {
        flexDirection: 'row',
        gap: 12,
    },
    subjectCard: {
        flex: 1,
        aspectRatio: 1,
        borderWidth: 4,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
    },
    subjectName: {
        fontSize: 18,
        fontWeight: '900',
        letterSpacing: 2,
    },
    bottomPadding: {
        height: 100,
    },
});
