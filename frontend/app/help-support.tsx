import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

export default function HelpSupportScreen() {
    const handleEmail = () => {
        Linking.openURL('mailto:support@jeelearnapp.com?subject=Help%20Request');
    };

    const faqs = [
        {
            question: "How do I track my progress?",
            answer: "Go to the 'YOU' tab to see your stats, mastery levels, and learning streak."
        },
        {
            question: "How does the Knowledge Map work?",
            answer: "The Map visualizes your JEE concepts. Black blocks are mastered, red are decaying, white are unlocked but not started."
        },
        {
            question: "How do flashcard reviews work?",
            answer: "We use spaced repetition. Cards you struggle with appear more often. Mark 'AGAIN' to see it sooner, 'GOOD' to space it out."
        },
        {
            question: "Can I use the app offline?",
            answer: "Yes! The app caches your data. You'll see 'OFFLINE MODE' banner when disconnected."
        },
        {
            question: "How do I add a question?",
            answer: "Tap the '+' button, take a photo of the question or type it manually."
        },
    ];

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#000" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>HELP & SUPPORT</Text>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {/* Contact Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>CONTACT US</Text>
                    <TouchableOpacity style={styles.contactCard} onPress={handleEmail}>
                        <Ionicons name="mail-outline" size={24} color="#FF3000" />
                        <View style={styles.contactInfo}>
                            <Text style={styles.contactLabel}>EMAIL SUPPORT</Text>
                            <Text style={styles.contactValue}>support@jeelearnapp.com</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color="#999" />
                    </TouchableOpacity>
                </View>

                {/* FAQ Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>FREQUENTLY ASKED QUESTIONS</Text>
                    {faqs.map((faq, index) => (
                        <View key={index} style={styles.faqItem}>
                            <Text style={styles.faqQuestion}>{faq.question}</Text>
                            <Text style={styles.faqAnswer}>{faq.answer}</Text>
                        </View>
                    ))}
                </View>

                {/* Quick Links */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>QUICK LINKS</Text>
                    <TouchableOpacity
                        style={styles.linkItem}
                        onPress={() => router.push('/terms-privacy')}
                    >
                        <Ionicons name="document-text-outline" size={20} color="#000" />
                        <Text style={styles.linkText}>Terms & Privacy Policy</Text>
                        <Ionicons name="chevron-forward" size={20} color="#999" />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.linkItem}
                        onPress={() => Linking.openURL('https://jeelearnapp.com')}
                    >
                        <Ionicons name="globe-outline" size={20} color="#000" />
                        <Text style={styles.linkText}>Visit Website</Text>
                        <Ionicons name="chevron-forward" size={20} color="#999" />
                    </TouchableOpacity>
                </View>

                <View style={styles.footer}>
                    <Text style={styles.versionText}>Version 1.0.1 • JEE Learning App</Text>
                    <Text style={styles.copyrightText}>© 2026 JEE Learn. All rights reserved.</Text>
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
        gap: 32,
    },
    section: {
        gap: 16,
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: '900',
        letterSpacing: 2,
        color: '#FF3000',
    },
    contactCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#F8F8F8',
        borderWidth: 2,
        borderColor: '#000',
        gap: 16,
    },
    contactInfo: {
        flex: 1,
    },
    contactLabel: {
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 1,
        color: '#666',
    },
    contactValue: {
        fontSize: 14,
        fontWeight: '600',
        marginTop: 4,
    },
    faqItem: {
        padding: 16,
        backgroundColor: '#F8F8F8',
        borderWidth: 1,
        borderColor: '#E0E0E0',
        gap: 8,
    },
    faqQuestion: {
        fontSize: 14,
        fontWeight: '700',
    },
    faqAnswer: {
        fontSize: 13,
        color: '#666',
        lineHeight: 20,
    },
    linkItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
        gap: 12,
    },
    linkText: {
        flex: 1,
        fontSize: 15,
        fontWeight: '500',
    },
    footer: {
        alignItems: 'center',
        paddingTop: 24,
        gap: 8,
    },
    versionText: {
        fontSize: 12,
        color: '#999',
    },
    copyrightText: {
        fontSize: 11,
        color: '#CCC',
    },
});
