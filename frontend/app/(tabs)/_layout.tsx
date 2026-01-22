import React from 'react';
import { Tabs } from 'expo-router';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const TabIcon = ({ name, label, focused }: { name: string; label: string; focused: boolean }) => (
    <View style={styles.tabItem}>
        <Ionicons
            name={name as any}
            size={20}
            color={focused ? '#FF3000' : '#000000'}
        />
        <Text style={[
            styles.tabLabel,
            focused && styles.tabLabelActive
        ]}>
            {label}
        </Text>
    </View>
);

// ... imports

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarStyle: styles.tabBar,
                tabBarShowLabel: false,
                tabBarActiveTintColor: '#FF3000',
                tabBarInactiveTintColor: '#000000',
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Feed',
                    tabBarIcon: ({ focused }) => (
                        <TabIcon name="grid-outline" label="FEED" focused={focused} />
                    ),
                }}
            />
            <Tabs.Screen
                name="learn"
                options={{
                    title: 'Map',
                    tabBarIcon: ({ focused }) => (
                        <TabIcon name="map-outline" label="MAP" focused={focused} />
                    ),
                }}
            />
            <Tabs.Screen
                name="camera"
                options={{
                    title: 'Ask',
                    tabBarIcon: ({ focused }) => (
                        <View style={styles.askButton}>
                            <Ionicons name="search" size={24} color="#FFFFFF" />
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="notifications"
                options={{
                    title: 'Inbox',
                    tabBarIcon: ({ focused }) => (
                        <TabIcon name="notifications-outline" label="INBOX" focused={focused} />
                    ),
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Profile',
                    tabBarIcon: ({ focused }) => (
                        <TabIcon name="person-outline" label="YOU" focused={focused} />
                    ),
                }}
            />
// removed search tab
        </Tabs>
    );
}

const styles = StyleSheet.create({
    tabBar: {
        backgroundColor: '#FFFFFF',
        borderTopWidth: 4,
        borderTopColor: '#000000',
        height: Platform.OS === 'ios' ? 90 : 70,
        paddingTop: 12,
        paddingBottom: Platform.OS === 'ios' ? 28 : 12,
    },
    tabItem: {
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
    },
    tabLabel: {
        fontSize: 9,
        fontWeight: '700',
        letterSpacing: 2,
        color: '#000000',
        textTransform: 'uppercase',
    },
    tabLabelActive: {
        color: '#FF3000',
    },
    askButton: {
        width: 56, // Slightly larger
        height: 56,
        borderRadius: 28, // Circular
        backgroundColor: '#FF3000',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: -32, // More pronounced lift
        borderWidth: 4,
        borderColor: '#000000',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
    },
});
