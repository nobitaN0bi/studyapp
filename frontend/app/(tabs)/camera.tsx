import React, { useState, useRef } from 'react';
import {
    StyleSheet,
    TouchableOpacity,
    View,
    Text,
    Modal,
    TextInput,
    Image,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AgentView from '../../components/AgentView';

type InputMode = 'camera' | 'gallery' | 'text' | 'preview';

export default function CameraScreen() {
    const [permission, requestPermission] = useCameraPermissions();
    const [showAgent, setShowAgent] = useState(false);
    const [capturedImage, setCapturedImage] = useState<string | null>(null);
    const [questionText, setQuestionText] = useState('');
    const [inputMode, setInputMode] = useState<InputMode>('camera');
    const cameraRef = useRef<CameraView>(null);

    // Handle camera permission
    if (!permission) {
        return (
            <View style={styles.container}>
                <Text style={styles.permissionText}>LOADING...</Text>
            </View>
        );
    }

    if (!permission.granted) {
        return (
            <View style={styles.container}>
                <View style={styles.permissionContainer}>
                    <Text style={styles.permissionTitle}>CAMERA ACCESS</Text>
                    <Text style={styles.permissionSubtitle}>
                        We need your permission to scan questions
                    </Text>
                    <TouchableOpacity style={styles.permissionButton} onPress={requestPermission}>
                        <Text style={styles.permissionButtonText}>GRANT ACCESS</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    }

    const takePicture = async () => {
        if (cameraRef.current) {
            try {
                const photo = await cameraRef.current.takePictureAsync({
                    quality: 0.8,
                    base64: true,
                });
                if (photo) {
                    setCapturedImage(photo.uri);
                    setInputMode('preview');
                }
            } catch (error) {
                console.error('Error taking picture:', error);
                Alert.alert('Error', 'Failed to capture image');
            }
        }
    };

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            quality: 0.8,
            base64: true,
        });

        if (!result.canceled && result.assets[0]) {
            setCapturedImage(result.assets[0].uri);
            setInputMode('preview');
        }
    };

    const handleTextSubmit = () => {
        if (questionText.trim()) {
            setShowAgent(true);
        }
    };

    const resetCapture = () => {
        setCapturedImage(null);
        setQuestionText('');
        setInputMode('camera');
    };

    const handleAskAgent = () => {
        setShowAgent(true);
    };

    // Manual Text Input Mode
    if (inputMode === 'text') {
        return (
            <SafeAreaView style={styles.container} edges={['top']}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.textInputContainer}
                >
                    {/* Header */}
                    <View style={styles.textHeader}>
                        <TouchableOpacity onPress={() => setInputMode('camera')}>
                            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
                        </TouchableOpacity>
                        <Text style={styles.textHeaderTitle}>TYPE QUESTION</Text>
                        <View style={{ width: 24 }} />
                    </View>

                    <ScrollView style={styles.textContent} keyboardShouldPersistTaps="handled">
                        <Text style={styles.textLabel}>01. YOUR QUESTION</Text>
                        <TextInput
                            style={styles.questionInput}
                            placeholder="TYPE YOUR QUESTION HERE..."
                            placeholderTextColor="#666666"
                            value={questionText}
                            onChangeText={setQuestionText}
                            multiline
                            numberOfLines={8}
                            textAlignVertical="top"
                            autoFocus
                        />

                        <TouchableOpacity
                            style={[
                                styles.submitButton,
                                !questionText.trim() && styles.submitButtonDisabled,
                            ]}
                            onPress={handleTextSubmit}
                            disabled={!questionText.trim()}
                        >
                            <Text style={styles.submitButtonText}>ASK AGENT</Text>
                            <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
                        </TouchableOpacity>
                    </ScrollView>
                </KeyboardAvoidingView>

                <Modal visible={showAgent} animationType="slide" presentationStyle="pageSheet">
                    <AgentView
                        onClose={() => {
                            setShowAgent(false);
                            resetCapture();
                        }}
                        questionText={questionText}
                    />
                </Modal>
            </SafeAreaView>
        );
    }

    // Image Preview Mode
    if (inputMode === 'preview' && capturedImage) {
        return (
            <View style={styles.container}>
                <Image source={{ uri: capturedImage }} style={styles.previewImage} />

                <View style={styles.previewOverlay}>
                    <View style={styles.previewHeader}>
                        <TouchableOpacity onPress={resetCapture} style={styles.previewBackButton}>
                            <Ionicons name="close" size={28} color="#FFFFFF" />
                        </TouchableOpacity>
                        <Text style={styles.previewTitle}>CAPTURED</Text>
                    </View>

                    <View style={styles.previewActions}>
                        <TouchableOpacity style={styles.retakeButton} onPress={resetCapture}>
                            <Ionicons name="refresh" size={20} color="#FFFFFF" />
                            <Text style={styles.retakeText}>RETAKE</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.askButton} onPress={handleAskAgent}>
                            <Text style={styles.askButtonText}>ASK AGENT</Text>
                            <Ionicons name="arrow-forward" size={20} color="#000000" />
                        </TouchableOpacity>
                    </View>
                </View>

                <Modal visible={showAgent} animationType="slide" presentationStyle="pageSheet">
                    <AgentView
                        onClose={() => {
                            setShowAgent(false);
                            resetCapture();
                        }}
                        imageUri={capturedImage}
                    />
                </Modal>
            </View>
        );
    }

    // Camera Mode (Default)
    return (
        <View style={styles.container}>
            <CameraView ref={cameraRef} style={styles.camera} facing="back" />

            {/* Overlay Grid */}
            <View style={styles.overlay} pointerEvents="none">
                <View style={styles.gridLine} />
                <View style={[styles.gridLine, styles.gridLineVertical]} />
            </View>

            {/* Top Header */}
            <SafeAreaView style={styles.cameraHeader} edges={['top']} pointerEvents="none">
                <Text style={styles.cameraLabel}>01. CAPTURE</Text>
                <Text style={styles.cameraTitle}>SCAN{'\n'}QUESTION</Text>
            </SafeAreaView>

            {/* Focus Frame */}
            <View style={styles.focusFrame} pointerEvents="none">
                <View style={[styles.corner, styles.cornerTL]} />
                <View style={[styles.corner, styles.cornerTR]} />
                <View style={[styles.corner, styles.cornerBL]} />
                <View style={[styles.corner, styles.cornerBR]} />
            </View>

            {/* Instructions */}
            <View style={styles.instructionBadge} pointerEvents="none">
                <Text style={styles.instructionText}>
                    POSITION QUESTION IN FRAME
                </Text>
            </View>

            {/* Bottom Controls */}
            <View style={styles.controls}>
                {/* Gallery Button */}
                <TouchableOpacity style={styles.sideButton} onPress={pickImage}>
                    <Ionicons name="images" size={24} color="#FFFFFF" />
                    <Text style={styles.sideButtonText}>GALLERY</Text>
                </TouchableOpacity>

                {/* Capture Button */}
                <TouchableOpacity style={styles.captureBtn} onPress={takePicture}>
                    <View style={styles.captureInner} />
                </TouchableOpacity>

                {/* Text Input Button */}
                <TouchableOpacity style={styles.sideButton} onPress={() => setInputMode('text')}>
                    <Ionicons name="create" size={24} color="#FFFFFF" />
                    <Text style={styles.sideButtonText}>TYPE</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000000',
    },
    camera: {
        flex: 1,
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
    },
    gridLine: {
        position: 'absolute',
        width: '100%',
        height: 1,
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    gridLineVertical: {
        width: 1,
        height: '100%',
    },
    cameraHeader: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        padding: 20,
    },
    cameraLabel: {
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 2,
        color: '#FF3000',
        marginBottom: 8,
    },
    cameraTitle: {
        fontSize: 32,
        fontWeight: '900',
        color: '#FFFFFF',
        letterSpacing: -1,
        lineHeight: 34,
    },
    focusFrame: {
        position: 'absolute',
        top: '25%',
        left: '10%',
        right: '10%',
        bottom: '35%',
    },
    corner: {
        position: 'absolute',
        width: 24,
        height: 24,
        borderColor: '#FF3000',
    },
    cornerTL: {
        top: 0,
        left: 0,
        borderTopWidth: 3,
        borderLeftWidth: 3,
    },
    cornerTR: {
        top: 0,
        right: 0,
        borderTopWidth: 3,
        borderRightWidth: 3,
    },
    cornerBL: {
        bottom: 0,
        left: 0,
        borderBottomWidth: 3,
        borderLeftWidth: 3,
    },
    cornerBR: {
        bottom: 0,
        right: 0,
        borderBottomWidth: 3,
        borderRightWidth: 3,
    },
    instructionBadge: {
        position: 'absolute',
        bottom: '25%',
        alignSelf: 'center',
        backgroundColor: 'rgba(0,0,0,0.7)',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    instructionText: {
        color: '#FFFFFF',
        fontSize: 11,
        fontWeight: '700',
        letterSpacing: 1,
    },
    controls: {
        height: 140,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: '#000000',
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.1)',
        paddingHorizontal: 20,
    },
    sideButton: {
        alignItems: 'center',
        gap: 8,
    },
    sideButtonText: {
        color: '#FFFFFF',
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 1,
    },
    captureBtn: {
        width: 80,
        height: 80,
        borderRadius: 40,
        borderWidth: 4,
        borderColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    captureInner: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: '#FF3000',
    },
    // Permission Styles
    permissionContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 40,
    },
    permissionText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '700',
    },
    permissionTitle: {
        fontSize: 32,
        fontWeight: '900',
        color: '#FFFFFF',
        letterSpacing: -1,
        marginBottom: 16,
    },
    permissionSubtitle: {
        fontSize: 14,
        color: '#999999',
        textAlign: 'center',
        marginBottom: 32,
    },
    permissionButton: {
        backgroundColor: '#FF3000',
        paddingHorizontal: 32,
        paddingVertical: 16,
        borderWidth: 2,
        borderColor: '#FFFFFF',
    },
    permissionButtonText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '700',
        letterSpacing: 1,
    },
    // Preview Styles
    previewImage: {
        flex: 1,
        resizeMode: 'cover',
    },
    previewOverlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'space-between',
    },
    previewHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        paddingTop: 60,
        gap: 16,
    },
    previewBackButton: {
        width: 44,
        height: 44,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    previewTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: '#FFFFFF',
        letterSpacing: 2,
    },
    previewActions: {
        flexDirection: 'row',
        padding: 20,
        paddingBottom: 40,
        gap: 16,
        backgroundColor: 'rgba(0,0,0,0.8)',
    },
    retakeButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        paddingVertical: 16,
        borderWidth: 2,
        borderColor: '#FFFFFF',
    },
    retakeText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '700',
    },
    askButton: {
        flex: 2,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        paddingVertical: 16,
        backgroundColor: '#FFFFFF',
    },
    askButtonText: {
        color: '#000000',
        fontSize: 14,
        fontWeight: '700',
    },
    // Text Input Styles
    textInputContainer: {
        flex: 1,
        backgroundColor: '#000000',
    },
    textHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.1)',
    },
    textHeaderTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: '#FFFFFF',
        letterSpacing: 2,
    },
    textContent: {
        flex: 1,
        padding: 20,
    },
    textLabel: {
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 2,
        color: '#FF3000',
        marginBottom: 16,
    },
    questionInput: {
        backgroundColor: '#111111',
        borderWidth: 2,
        borderColor: '#333333',
        padding: 16,
        fontSize: 16,
        color: '#FFFFFF',
        minHeight: 200,
        marginBottom: 24,
    },
    submitButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        backgroundColor: '#FF3000',
        paddingVertical: 16,
        borderWidth: 2,
        borderColor: '#FFFFFF',
    },
    submitButtonDisabled: {
        opacity: 0.5,
    },
    submitButtonText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '700',
        letterSpacing: 1,
    },
});
