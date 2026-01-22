import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

export default function TermsPrivacyScreen() {
    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#000" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>TERMS & PRIVACY</Text>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {/* Terms of Service */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>TERMS OF SERVICE</Text>
                    <Text style={styles.lastUpdated}>Last updated: January 2026</Text>

                    <View style={styles.article}>
                        <Text style={styles.articleTitle}>1. Acceptance of Terms</Text>
                        <Text style={styles.articleText}>
                            By downloading, accessing, or using the JEE Learning App, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the app.
                        </Text>
                    </View>

                    <View style={styles.article}>
                        <Text style={styles.articleTitle}>2. Use of Service</Text>
                        <Text style={styles.articleText}>
                            The app is designed to help students prepare for JEE examinations. You agree to use the service only for lawful purposes and in accordance with these terms.
                        </Text>
                    </View>

                    <View style={styles.article}>
                        <Text style={styles.articleTitle}>3. User Accounts</Text>
                        <Text style={styles.articleText}>
                            You are responsible for maintaining the confidentiality of your account credentials. You agree to notify us immediately of any unauthorized use of your account.
                        </Text>
                    </View>

                    <View style={styles.article}>
                        <Text style={styles.articleTitle}>4. Intellectual Property</Text>
                        <Text style={styles.articleText}>
                            All content, including questions, solutions, videos, and study materials are protected by copyright. You may not reproduce, distribute, or create derivative works without permission.
                        </Text>
                    </View>

                    <View style={styles.article}>
                        <Text style={styles.articleTitle}>5. Limitation of Liability</Text>
                        <Text style={styles.articleText}>
                            The app is provided "as is" without warranties. We are not responsible for any examination results or academic outcomes.
                        </Text>
                    </View>
                </View>

                <View style={styles.divider} />

                {/* Privacy Policy */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>PRIVACY POLICY</Text>
                    <Text style={styles.lastUpdated}>Last updated: January 2026</Text>

                    <View style={styles.article}>
                        <Text style={styles.articleTitle}>Information We Collect</Text>
                        <Text style={styles.articleText}>
                            • Account information (name, email, target exam){'\n'}
                            • Learning progress and performance data{'\n'}
                            • Questions and answers you submit{'\n'}
                            • Device information for app optimization
                        </Text>
                    </View>

                    <View style={styles.article}>
                        <Text style={styles.articleTitle}>How We Use Your Data</Text>
                        <Text style={styles.articleText}>
                            • To personalize your learning experience{'\n'}
                            • To track and display your progress{'\n'}
                            • To improve our AI-powered learning recommendations{'\n'}
                            • To provide customer support
                        </Text>
                    </View>

                    <View style={styles.article}>
                        <Text style={styles.articleTitle}>Data Security</Text>
                        <Text style={styles.articleText}>
                            We implement industry-standard security measures to protect your personal information. Your data is encrypted in transit and at rest.
                        </Text>
                    </View>

                    <View style={styles.article}>
                        <Text style={styles.articleTitle}>Your Rights</Text>
                        <Text style={styles.articleText}>
                            You have the right to access, correct, or delete your personal data. Contact us at privacy@jeelearnapp.com for data requests.
                        </Text>
                    </View>

                    <View style={styles.article}>
                        <Text style={styles.articleTitle}>Contact</Text>
                        <Text style={styles.articleText}>
                            For questions about these terms or your privacy, contact:{'\n'}
                            Email: legal@jeelearnapp.com
                        </Text>
                    </View>
                </View>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>
                        By using JEE Learning App, you acknowledge that you have read and understood these terms.
                    </Text>
                </View>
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
    content: {
        padding: 20,
        paddingBottom: 60,
    },
    section: {
        gap: 16,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '900',
        letterSpacing: 2,
        color: '#FF3000',
    },
    lastUpdated: {
        fontSize: 11,
        color: '#999',
        fontStyle: 'italic',
    },
    article: {
        gap: 8,
    },
    articleTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: '#000',
    },
    articleText: {
        fontSize: 13,
        color: '#444',
        lineHeight: 20,
    },
    divider: {
        height: 2,
        backgroundColor: '#000',
        marginVertical: 32,
    },
    footer: {
        marginTop: 32,
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: '#E0E0E0',
    },
    footerText: {
        fontSize: 12,
        color: '#666',
        textAlign: 'center',
        fontStyle: 'italic',
    },
});
