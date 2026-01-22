import React, { useState, useEffect, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Modal,
    Alert,
    RefreshControl,
    Image,
    TextInput,
    Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useStore } from '../../store/useStore';
import { api } from '../../services/api';

export default function ProfileScreen() {
    const { user, clearUser } = useStore();
    const [stats, setStats] = useState<any>(null);
    const [flashcards, setFlashcards] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    // Modals
    const [showSettingsModal, setShowSettingsModal] = useState(false);
    const [showFlashcardModal, setShowFlashcardModal] = useState(false);
    const [showUpgradeModal, setShowUpgradeModal] = useState(false);
    const [currentCard, setCurrentCard] = useState(0);
    const [showAnswer, setShowAnswer] = useState(false);

    // Edit Profile State
    const [isEditing, setIsEditing] = useState(false);
    const [editName, setEditName] = useState('Nobita Nobi');
    const [editBio, setEditBio] = useState('Aspiring IITian | Class 11');

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        setLoading(true);
        try {
            const userId = user?.id || 'mock_user';
            const [userProfile, userFlashcards] = await Promise.all([
                api.getUserStats(userId),
                api.getDueFlashcards(userId)
            ]);
            setStats(userProfile);
            setFlashcards(userFlashcards);
        } catch (error) {
            console.error('Error loading profile:', error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    const handleRefresh = useCallback(() => {
        setRefreshing(true);
        loadData();
    }, []);

    const handleLogout = () => {
        Alert.alert(
            "Logout",
            "Are you sure you want to logout?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Logout",
                    style: "destructive",
                    onPress: () => {
                        clearUser();
                        // Navigation to login handled by auth flow in _layout or index
                    }
                }
            ]
        );
    };

    const handleSaveProfile = () => {
        // Here we would call API to update profile
        setIsEditing(false);
        Alert.alert("Success", "Profile updated successfully!");
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView
                contentContainerStyle={styles.content}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
            >
                {/* Header */}
                <View style={styles.header}>
                    <View style={styles.headerTop}>
                        <View>
                            <Text style={styles.sectionLabel}>05. PROFILER</Text>
                            <Text style={styles.heroTitle}>YOUR{"\n"}STATS</Text>
                        </View>
                        <TouchableOpacity style={styles.settingsButton} onPress={() => setShowSettingsModal(true)}>
                            <Ionicons name="settings-sharp" size={24} color="#000000" />
                        </TouchableOpacity>
                    </View>

                    {/* Profile Card */}
                    <View style={styles.profileCard}>
                        <View style={styles.avatarContainer}>
                            <Image
                                source={{ uri: 'https://ui-avatars.com/api/?name=Nobita+Nobi&background=000000&color=fff&size=128' }}
                                style={styles.avatar}
                            />
                            <View style={[styles.rankBadge, stats?.user?.isPremium && { backgroundColor: '#FFD700', borderColor: '#DAA520' }]}>
                                {stats?.user?.isPremium ? (
                                    <Ionicons name="star" size={10} color="#FFF" />
                                ) : (
                                    <Text style={styles.rankText}>#{stats?.rank || '42'}</Text>
                                )}
                            </View>
                        </View>
                        <View style={styles.profileInfo}>
                            <Text style={styles.userName}>{editName}</Text>
                            <Text style={styles.userBio}>{editBio}</Text>
                            <View style={styles.levelTag}>
                                <Text style={styles.levelText}>LEVEL {Math.floor((stats?.xp || 0) / 1000) + 1}</Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Offline Banner */}
                <View style={styles.offlineBanner}>
                    <Ionicons name="cloud-offline" size={16} color="#000" />
                    <Text style={styles.offlineText}>OFFLINE MODE • MOCK DATA</Text>
                </View>

                {/* Premium Banner (Only if not premium) */}
                {!stats?.user?.isPremium && (
                    <TouchableOpacity style={styles.premiumBanner} onPress={() => setShowUpgradeModal(true)}>
                        <View style={styles.premiumContent}>
                            <View style={styles.premiumIcon}>
                                <Ionicons name="star" size={24} color="#FFF" />
                            </View>
                            <View>
                                <Text style={styles.premiumTitle}>UPGRADE TO PREMIUM</Text>
                                <Text style={styles.premiumSubtitle}>Get unlimited insights & badging</Text>
                            </View>
                        </View>
                        <Ionicons name="chevron-forward" size={24} color="#FFF" />
                    </TouchableOpacity>
                )}

                {/* Stats Grid */}
                <View style={styles.statsGrid}>
                    <View style={styles.statBox}>
                        <Text style={styles.statValue}>{stats?.streak_days || 0}</Text>
                        <Text style={styles.statLabel}>DAY STREAK</Text>
                    </View>
                    <View style={styles.statBox}>
                        <Text style={styles.statValue}>{stats?.xp || 0}</Text>
                        <Text style={styles.statLabel}>TOTAL XP</Text>
                    </View>
                    <View style={styles.statBox}>
                        <Text style={styles.statValue}>{stats?.problems_solved || 0}</Text>
                        <Text style={styles.statLabel}>SOLVED</Text>
                    </View>
                    <View style={styles.statBox}>
                        <Text style={styles.statValue}>{Math.floor((stats?.xp || 0) / 60)}h</Text>
                        <Text style={styles.statLabel}>HOURS</Text>
                    </View>
                </View>

                {/* Mastery Progress */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>SUBJECT MASTERY</Text>
                    <View style={styles.masteryList}>
                        {Object.entries(stats?.mastery || {}).map(([subject, level]: [string, any]) => (
                            <View key={subject} style={styles.masteryItem}>
                                <View style={styles.masteryInfo}>
                                    <Text style={styles.subjectName}>{subject}</Text>
                                    <Text style={styles.masteryPerc}>{Math.round(level * 100)}%</Text>
                                </View>
                                <View style={styles.progressBarBg}>
                                    <View style={[styles.progressBarFill, { width: `${level * 100}%` }]} />
                                </View>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Due Flashcards */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>DUE FOR REVIEW</Text>
                        <Text style={styles.countBadge}>{flashcards.length}</Text>
                    </View>

                    {flashcards.length > 0 ? (
                        <TouchableOpacity style={styles.flashcardPreview} onPress={() => setShowFlashcardModal(true)}>
                            <View style={styles.cardStackEffect} />
                            <View style={styles.cardFront}>
                                <Text style={styles.cardQuestion} numberOfLines={2}>
                                    {flashcards[0].front}
                                </Text>
                                <View style={styles.startReview}>
                                    <Text style={styles.startText}>START REVIEW</Text>
                                    <Ionicons name="arrow-forward" size={16} color="#FFF" />
                                </View>
                            </View>
                        </TouchableOpacity>
                    ) : (
                        <View style={styles.emptyState}>
                            <Ionicons name="checkmark-circle" size={48} color="#CCC" />
                            <Text style={styles.emptyText}>All caught up!</Text>
                        </View>
                    )}
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>

            {/* Settings Modal */}
            <Modal
                visible={showSettingsModal}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setShowSettingsModal(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.settingsModal}>
                        <View style={styles.settingsHeader}>
                            <Text style={styles.settingsTitle}>SETTINGS</Text>
                            <TouchableOpacity
                                style={styles.closeButton}
                                onPress={() => setShowSettingsModal(false)}
                            >
                                <Text style={styles.closeText}>×</Text>
                            </TouchableOpacity>
                        </View>

                        <TouchableOpacity
                            style={styles.settingsItem}
                            onPress={() => setIsEditing(true)}
                        >
                            <Ionicons name="person-outline" size={20} color="#000000" />
                            <Text style={styles.settingsItemText}>Edit Profile</Text>
                            <Ionicons name="chevron-forward" size={20} color="#999999" />
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.settingsItem}
                            onPress={() => Alert.alert('Notifications', 'Notifications enabled.')}
                        >
                            <Ionicons name="notifications-outline" size={20} color="#000000" />
                            <Text style={styles.settingsItemText}>Notifications</Text>
                            <View pointerEvents="none">
                                <Switch value={true} trackColor={{ false: "#767577", true: "#FF3000" }} />
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.settingsItem}
                            onPress={() => Alert.alert('Target Exam', 'Target: JEE Advanced 2025 selected.')}
                        >
                            <Ionicons name="school-outline" size={20} color="#000000" />
                            <Text style={styles.settingsItemText}>Target Exam</Text>
                            <Text style={{ fontSize: 12, fontWeight: '700', color: '#FF3000' }}>JEE 2025</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.settingsItem}
                            onPress={() => {
                                setShowSettingsModal(false);
                                router.push('/history');
                            }}
                        >
                            <Ionicons name="time-outline" size={20} color="#000000" />
                            <Text style={styles.settingsItemText}>History</Text>
                            <Ionicons name="chevron-forward" size={20} color="#999999" />
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.settingsItem}
                            onPress={() => {
                                setShowSettingsModal(false);
                                router.push('/help-support');
                            }}
                        >
                            <Ionicons name="help-circle-outline" size={20} color="#000000" />
                            <Text style={styles.settingsItemText}>Help & Support</Text>
                            <Ionicons name="chevron-forward" size={20} color="#999999" />
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.settingsItem}
                            onPress={() => {
                                setShowSettingsModal(false);
                                router.push('/terms-privacy');
                            }}
                        >
                            <Ionicons name="document-text-outline" size={20} color="#000000" />
                            <Text style={styles.settingsItemText}>Terms & Privacy</Text>
                            <Ionicons name="chevron-forward" size={20} color="#999999" />
                        </TouchableOpacity>

                        <View style={styles.settingsDivider} />

                        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                            <Ionicons name="log-out-outline" size={20} color="#FF3000" />
                            <Text style={styles.logoutText}>LOGOUT</Text>
                        </TouchableOpacity>

                        <Text style={styles.versionText}>Version 1.0.1 • JEE Learning App</Text>
                    </View>
                </View>
            </Modal>

            {/* Edit Profile Modal */}
            <Modal
                visible={isEditing}
                animationType="fade"
                transparent={true}
                onRequestClose={() => setIsEditing(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.confirmModal}>
                        <Text style={styles.confirmTitle}>EDIT PROFILE</Text>

                        <Text style={styles.inputLabel}>FULL NAME</Text>
                        <TextInput
                            style={styles.inputField}
                            value={editName}
                            onChangeText={setEditName}
                            placeholder="Enter Name"
                        />

                        <Text style={styles.inputLabel}>BIO</Text>
                        <TextInput
                            style={styles.inputField}
                            value={editBio}
                            onChangeText={setEditBio}
                            placeholder="Enter Bio"
                        />

                        <View style={styles.confirmActions}>
                            <TouchableOpacity
                                style={styles.cancelButton}
                                onPress={() => setIsEditing(false)}
                            >
                                <Text style={styles.cancelText}>CANCEL</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.confirmButton}
                                onPress={handleSaveProfile}
                            >
                                <Text style={styles.confirmText}>SAVE</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            {/* Flashcard Modal */}
            <Modal
                visible={showFlashcardModal && flashcards.length > 0}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setShowFlashcardModal(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.flashcardModal}>
                        <TouchableOpacity
                            style={styles.closeButton}
                            onPress={() => {
                                setShowFlashcardModal(false);
                                setCurrentCard(0);
                                setShowAnswer(false);
                            }}
                        >
                            <Text style={styles.closeText}>×</Text>
                        </TouchableOpacity>

                        <Text style={styles.cardProgress}>
                            {String(currentCard + 1).padStart(2, '0')} / {String(flashcards.length).padStart(2, '0')}
                        </Text>

                        <TouchableOpacity
                            style={styles.flashcardContent}
                            onPress={() => setShowAnswer(!showAnswer)}
                            activeOpacity={0.9}
                        >
                            <Text style={styles.cardType}>
                                {showAnswer ? 'ANSWER' : 'QUESTION'}
                            </Text>
                            <Text style={styles.cardText}>
                                {showAnswer
                                    ? flashcards[currentCard]?.back
                                    : flashcards[currentCard]?.front}
                            </Text>
                            {!showAnswer && (
                                <Text style={styles.tapHint}>TAP TO REVEAL</Text>
                            )}
                        </TouchableOpacity>

                        {showAnswer && (
                            <View style={styles.reviewButtons}>
                                <TouchableOpacity
                                    style={[styles.reviewBtn, { borderColor: '#FF3000' }]}
                                    onPress={() => {
                                        if (currentCard < flashcards.length - 1) {
                                            setCurrentCard(c => c + 1);
                                            setShowAnswer(false);
                                        } else {
                                            setShowFlashcardModal(false);
                                            Alert.alert("Review Complete", "Great job!");
                                        }
                                    }}
                                >
                                    <Text style={[styles.reviewBtnText, { color: '#FF3000' }]}>AGAIN</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[styles.reviewBtn, { backgroundColor: '#000' }]}
                                    onPress={() => {
                                        if (currentCard < flashcards.length - 1) {
                                            setCurrentCard(c => c + 1);
                                            setShowAnswer(false);
                                        } else {
                                            setShowFlashcardModal(false);
                                            Alert.alert("Review Complete", "Great job!");
                                        }
                                    }}
                                >
                                    <Text style={[styles.reviewBtnText, { color: '#FFF' }]}>GOOD</Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    </View>
                </View>
            </Modal>

            {/* Upgrade Modal */}
            <Modal
                visible={showUpgradeModal}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setShowUpgradeModal(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.upgradeModal}>
                        <TouchableOpacity
                            style={styles.closeButtonAbsolute}
                            onPress={() => setShowUpgradeModal(false)}
                        >
                            <Ionicons name="close" size={24} color="#000" />
                        </TouchableOpacity>

                        <View style={styles.upgradeHeader}>
                            <Ionicons name="star" size={48} color="#FFD700" />
                            <Text style={styles.upgradeTitle}>GO PREMIUM</Text>
                            <Text style={styles.upgradeSubtitle}>Unlock your full potential</Text>
                        </View>

                        <View style={styles.planCard}>
                            <View style={styles.planHeader}>
                                <Text style={styles.planName}>YEARLY</Text>
                                <View style={styles.bestValueTag}>
                                    <Text style={styles.bestValueText}>BEST VALUE</Text>
                                </View>
                            </View>
                            <Text style={styles.planPrice}>₹999<Text style={styles.planPeriod}>/year</Text></Text>
                            <View style={styles.planFeatures}>
                                <View style={styles.featureItem}>
                                    <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
                                    <Text style={styles.featureText}>Unlimited Question Solving</Text>
                                </View>
                                <View style={styles.featureItem}>
                                    <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
                                    <Text style={styles.featureText}>Detailed Performance Analytics</Text>
                                </View>
                                <View style={styles.featureItem}>
                                    <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
                                    <Text style={styles.featureText}>Exclusive Gold Star Badge</Text>
                                </View>
                            </View>
                            <TouchableOpacity
                                style={styles.upgradeButton}
                                onPress={() => {
                                    setShowUpgradeModal(false);
                                    // Mock upgrade
                                    setStats((prev: any) => ({ ...prev, user: { ...prev.user, isPremium: true } }));
                                    Alert.alert('Success', 'Welcome to Premium!');
                                }}
                            >
                                <Text style={styles.upgradeButtonText}>UPGRADE NOW</Text>
                            </TouchableOpacity>
                        </View>

                        <TouchableOpacity onPress={() => Alert.alert('Restore', 'Checking purchases...')}>
                            <Text style={styles.restoreText}>Restore Purchases</Text>
                        </TouchableOpacity>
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
    content: {
        paddingBottom: 40,
    },
    header: {
        padding: 20,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 4,
        borderBottomColor: '#000000',
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 20,
    },
    sectionLabel: {
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 2,
        color: '#FF3000',
        marginBottom: 8,
    },
    heroTitle: {
        fontSize: 42,
        fontWeight: '900',
        color: '#000000',
        letterSpacing: -2,
        lineHeight: 42,
    },
    settingsButton: {
        padding: 8,
        borderWidth: 2,
        borderColor: '#000',
        borderRadius: 4,
    },
    profileCard: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 20,
    },
    avatarContainer: {
        position: 'relative',
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        borderWidth: 4,
        borderColor: '#000000',
    },
    rankBadge: {
        position: 'absolute',
        bottom: -4,
        right: -4,
        backgroundColor: '#FF3000',
        borderWidth: 2,
        borderColor: '#000000',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 12,
    },
    rankText: {
        color: '#FFF',
        fontWeight: '900',
        fontSize: 10,
    },
    profileInfo: {
        flex: 1,
        gap: 4,
    },
    userName: {
        fontSize: 24,
        fontWeight: '900',
        color: '#000000',
        marginBottom: 4,
    },
    userBio: {
        fontSize: 14,
        color: '#666666',
        marginBottom: 8,
    },
    levelTag: {
        backgroundColor: '#000000',
        alignSelf: 'flex-start',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
    },
    levelText: {
        color: '#FFFFFF',
        fontWeight: '700',
        fontSize: 10,
        letterSpacing: 1,
    },
    offlineBanner: {
        backgroundColor: '#F2F2F2',
        paddingVertical: 8,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#E0E0E0',
    },
    offlineText: {
        fontSize: 10,
        fontWeight: '700',
        color: '#666',
        letterSpacing: 1,
    },
    statsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        padding: 20,
        gap: 12,
    },
    statBox: {
        flex: 1,
        minWidth: '45%',
        backgroundColor: '#F2F2F2',
        padding: 16,
        borderWidth: 2,
        borderColor: '#000000',
        alignItems: 'center',
    },
    statValue: {
        fontSize: 24,
        fontWeight: '900',
        color: '#000000',
    },
    statLabel: {
        fontSize: 10,
        fontWeight: '700',
        color: '#666666',
        letterSpacing: 1,
        marginTop: 4,
    },
    section: {
        padding: 20,
        paddingTop: 0,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '900',
        color: '#000000',
        letterSpacing: 1,
        marginBottom: 16,
    },
    countBadge: {
        backgroundColor: '#FF3000',
        color: '#FFF',
        fontWeight: 'bold',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 8,
        fontSize: 12,
        overflow: 'hidden',
    },
    masteryList: {
        gap: 16,
    },
    masteryItem: {
        gap: 8,
    },
    masteryInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    subjectName: {
        fontWeight: '700',
        fontSize: 14,
    },
    masteryPerc: {
        fontWeight: '700',
        color: '#FF3000',
    },
    progressBarBg: {
        height: 8,
        backgroundColor: '#F2F2F2',
        borderRadius: 4,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: '#000000',
    },
    flashcardPreview: {
        height: 160,
        position: 'relative',
    },
    cardStackEffect: {
        position: 'absolute',
        top: 8,
        left: 8,
        right: -8,
        bottom: -8,
        backgroundColor: '#FF3000',
        borderWidth: 2,
        borderColor: '#000',
        borderRadius: 8,
    },
    cardFront: {
        flex: 1,
        backgroundColor: '#FFF',
        borderWidth: 2,
        borderColor: '#000',
        borderRadius: 8,
        padding: 24,
        justifyContent: 'space-between',
    },
    cardQuestion: {
        fontSize: 16,
        fontWeight: '600',
        lineHeight: 24,
    },
    startReview: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#000',
        alignSelf: 'flex-start',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        gap: 8,
    },
    startText: {
        color: '#FFF',
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 1,
    },
    emptyState: {
        padding: 40,
        alignItems: 'center',
        gap: 16,
        borderWidth: 2,
        borderColor: '#E0E0E0',
        borderStyle: 'dashed',
        borderRadius: 8,
    },
    emptyText: {
        color: '#999',
        fontSize: 16,
        fontWeight: '600',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.8)',
        justifyContent: 'flex-end',
    },
    settingsModal: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 24,
        maxHeight: '80%',
    },
    settingsHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    settingsTitle: {
        fontSize: 20,
        fontWeight: '900',
        letterSpacing: 1,
    },
    closeButton: {
        width: 32,
        height: 32,
        backgroundColor: '#F2F2F2',
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    closeText: {
        fontSize: 24,
        lineHeight: 28,
        color: '#666',
    },
    settingsItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F2F2F2',
        gap: 12,
    },
    settingsItemText: {
        flex: 1,
        fontSize: 16,
        fontWeight: '500',
    },
    settingsDivider: {
        height: 1,
        backgroundColor: '#F2F2F2',
        marginVertical: 24,
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        backgroundColor: '#FFF5F2',
        borderRadius: 12,
        gap: 8,
    },
    logoutText: {
        color: '#FF3000',
        fontWeight: '700',
        letterSpacing: 1,
    },
    versionText: {
        textAlign: 'center',
        marginTop: 24,
        color: '#999',
        fontSize: 12,
    },
    flashcardModal: {
        flex: 1,
        backgroundColor: '#FF3000', // Study mode
        padding: 24,
        paddingTop: 60,
    },
    cardProgress: {
        color: '#FFF',
        textAlign: 'center',
        fontWeight: '900',
        fontSize: 16,
        marginBottom: 24,
    },
    flashcardContent: {
        flex: 1,
        backgroundColor: '#FFF',
        borderRadius: 24,
        padding: 32,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        marginBottom: 40,
    },
    cardType: {
        fontSize: 12,
        fontWeight: '900',
        letterSpacing: 2,
        color: '#FF3000',
        marginBottom: 24,
    },
    cardText: {
        fontSize: 24,
        fontWeight: '600',
        textAlign: 'center',
        lineHeight: 32,
    },
    tapHint: {
        position: 'absolute',
        bottom: 32,
        fontSize: 10,
        fontWeight: '700',
        color: '#999',
        letterSpacing: 1,
    },
    reviewButtons: {
        flexDirection: 'row',
        gap: 16,
        marginBottom: 40,
    },
    reviewBtn: {
        flex: 1,
        paddingVertical: 20,
        borderRadius: 12,
        backgroundColor: '#FFF',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#000',
    },
    reviewBtnText: {
        fontWeight: '900',
        letterSpacing: 1,
    },
    // New Styles for Edit Profile
    confirmModal: {
        backgroundColor: '#FFFFFF',
        margin: 24,
        padding: 24,
        borderRadius: 16,
        borderWidth: 4,
        borderColor: '#000',
    },
    confirmTitle: {
        fontSize: 20,
        fontWeight: '900',
        marginBottom: 24,
        textAlign: 'center',
    },
    inputLabel: {
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 1,
        marginBottom: 8,
        color: '#666',
    },
    inputField: {
        borderWidth: 2,
        borderColor: '#000',
        padding: 12,
        marginBottom: 16,
        fontSize: 16,
        fontWeight: '600',
        backgroundColor: '#FFF',
    },
    confirmActions: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 8,
    },
    cancelButton: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#000',
    },
    cancelText: {
        fontWeight: '700',
    },
    confirmButton: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
        backgroundColor: '#000',
        borderWidth: 2,
        borderColor: '#000',
    },
    confirmText: {
        color: '#FFF',
        fontWeight: '700',
    },
    premiumBanner: {
        margin: 20,
        marginTop: 0,
        backgroundColor: '#000',
        padding: 20,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        shadowColor: "#FFD700",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    premiumContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    premiumIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#FFD700',
        justifyContent: 'center',
        alignItems: 'center',
    },
    premiumTitle: {
        color: '#FFF',
        fontSize: 14,
        fontWeight: '900',
        letterSpacing: 1,
    },
    premiumSubtitle: {
        color: '#CCC',
        fontSize: 12,
    },
    upgradeModal: {
        backgroundColor: '#FFF',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 24,
        paddingTop: 48,
        minHeight: 500,
        alignItems: 'center',
    },
    closeButtonAbsolute: {
        position: 'absolute',
        top: 24,
        right: 24,
        width: 32,
        height: 32,
        backgroundColor: '#F5F5F5',
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    upgradeHeader: {
        alignItems: 'center',
        marginBottom: 32,
    },
    upgradeTitle: {
        fontSize: 24,
        fontWeight: '900',
        letterSpacing: 2,
        marginVertical: 12,
    },
    upgradeSubtitle: {
        fontSize: 14,
        color: '#666',
        fontWeight: '500',
    },
    planCard: {
        width: '100%',
        backgroundColor: '#FFF',
        borderWidth: 2,
        borderColor: '#000',
        borderRadius: 16,
        padding: 24,
        marginBottom: 24,
    },
    planHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    planName: {
        fontSize: 18,
        fontWeight: '900',
    },
    bestValueTag: {
        backgroundColor: '#FFD700',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
    },
    bestValueText: {
        fontSize: 10,
        fontWeight: '700',
        color: '#000',
    },
    planPrice: {
        fontSize: 42,
        fontWeight: '900',
        marginBottom: 24,
    },
    planPeriod: {
        fontSize: 14,
        color: '#666',
        fontWeight: '600',
    },
    planFeatures: {
        gap: 16,
        marginBottom: 24,
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    featureText: {
        fontSize: 14,
        fontWeight: '500',
    },
    upgradeButton: {
        backgroundColor: '#000',
        paddingVertical: 16,
        borderRadius: 8,
        alignItems: 'center',
    },
    upgradeButtonText: {
        color: '#FFF',
        fontWeight: '800',
        letterSpacing: 2,
    },
    restoreText: {
        color: '#999',
        fontSize: 12,
        fontWeight: '600',
    },
});
