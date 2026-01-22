/**
 * Mock Service Layer
 * ==================
 * Provides immediate mock responses for UI testing without backend.
 * Use when backend is offline or for rapid UI development.
 */

import { colors, subjectColors } from '../theme/swiss';

// Types
export interface Voxel {
    id: string;
    subject: string;
    chapter: string;
    mastery: number;
    status: 'locked' | 'unlocked' | 'mastered' | 'decaying';
}

export interface AgentThought {
    stage: 'ingest' | 'vision' | 'retrieval' | 'reasoning' | 'error';
    content: string;
    timestamp: number;
}

export interface AgentResult {
    type: 'hint' | 'solution' | 'error';
    content: string;
    relatedConcepts: string[];
    action?: string;
}

export interface Video {
    id: string;
    title: string;
    thumbnail: string;
    duration: string;
    subject: string;
    chapter: string;
}

export interface Question {
    id: string;
    title: string;
    content: string;
    subject: string;
    chapter: string;
}

// JEE Syllabus Data
const JEE_SYLLABUS = {
    Mathematics: [
        'Sets, Relations & Functions', 'Complex Numbers', 'Quadratic Equations',
        'Matrices & Determinants', 'Permutations & Combinations', 'Binomial Theorem',
        'Sequence & Series', 'Limits, Continuity & Differentiability', 'Integral Calculus',
        'Differential Equations', 'Coordinate Geometry', 'Three Dimensional Geometry',
        'Vector Algebra', 'Statistics & Probability', 'Trigonometry'
    ],
    Physics: [
        'Units & Dimensions', 'Kinematics', 'Laws of Motion', 'Work, Energy & Power',
        'Rotational Motion', 'Gravitation', 'Properties of Solids & Fluids',
        'Thermodynamics', 'Kinetic Theory of Gases', 'Oscillations & Waves',
        'Electrostatics', 'Current Electricity', 'Magnetic Effects of Current',
        'Electromagnetic Induction', 'Optics', 'Dual Nature of Matter', 'Atoms & Nuclei'
    ],
    Chemistry: [
        'Some Basic Concepts of Chemistry', 'Structure of Atom', 'Chemical Bonding',
        'States of Matter', 'Thermodynamics', 'Equilibrium', 'Redox Reactions',
        'Hydrogen', 's-Block Elements', 'p-Block Elements', 'Organic Chemistry Basics',
        'Hydrocarbons', 'Environmental Chemistry', 'Solid State', 'Solutions',
        'Electrochemistry', 'Chemical Kinetics', 'Surface Chemistry'
    ]
};

// Mock Data Generators
export const mockService = {
    /**
     * Generate voxel map data for Knowledge World
     */
    getVoxelMap: (): Voxel[] => {
        const voxels: Voxel[] = [];

        Object.entries(JEE_SYLLABUS).forEach(([subject, chapters]) => {
            chapters.forEach((chapter, index) => {
                const rand = Math.random();
                let status: Voxel['status'] = 'locked';
                let mastery = 0;

                if (rand > 0.8) {
                    status = 'mastered';
                    mastery = 0.8 + Math.random() * 0.2;
                } else if (rand > 0.6) {
                    status = 'decaying';
                    mastery = 0.4 + Math.random() * 0.3;
                } else if (rand > 0.3) {
                    status = 'unlocked';
                    mastery = 0.1 + Math.random() * 0.4;
                }

                voxels.push({
                    id: `${subject.slice(0, 3).toLowerCase()}_${index}`,
                    subject,
                    chapter,
                    mastery,
                    status,
                });
            });
        });

        return voxels;
    },

    /**
     * Simulate agent thinking stream
     */
    getAgentStream: async function* (input: string): AsyncGenerator<AgentThought> {
        const stages: AgentThought[] = [
            { stage: 'ingest', content: 'Analyzing input structure...', timestamp: Date.now() },
            { stage: 'vision', content: `Detected: "${input.slice(0, 50)}..."`, timestamp: Date.now() },
            { stage: 'retrieval', content: 'Querying RAG Knowledge Graph...', timestamp: Date.now() },
            { stage: 'retrieval', content: 'Located relevant concepts: Integration, Calculus III', timestamp: Date.now() },
            { stage: 'retrieval', content: 'Found 3 similar solved examples in database.', timestamp: Date.now() },
            { stage: 'reasoning', content: 'Decomposing problem into sub-steps...', timestamp: Date.now() },
            { stage: 'reasoning', content: 'Checking edge cases and boundary conditions...', timestamp: Date.now() },
            { stage: 'reasoning', content: 'Synthesizing final step-by-step explanation...', timestamp: Date.now() },
        ];

        for (const thought of stages) {
            await new Promise(r => setTimeout(r, 600 + Math.random() * 600));
            yield { ...thought, timestamp: Date.now() };
        }
    },

    /**
     * Get mock agent result
     */
    getAgentResult: (): AgentResult => ({
        type: 'hint',
        content: `This is an **Integration by Parts** problem.\n\nRecall the formula:\n$$ \\int u \\, dv = uv - \\int v \\, du $$\n\n**Strategy**: Choose u = ln(x) and dv = x dx.`,
        relatedConcepts: ['Integration by Parts', 'Logarithmic Functions', 'Definite Integrals'],
        action: 'Try computing du and v first!'
    }),

    /**
     * Get mock videos for a topic
     */
    getVideos: (topic?: string): Video[] => [
        {
            id: 'v1',
            title: 'Integration by Parts - Complete Guide',
            thumbnail: 'https://img.youtube.com/vi/qCLM7F3490M/maxresdefault.jpg',
            duration: '12:45',
            subject: 'Mathematics',
            chapter: 'Integral Calculus'
        },
        {
            id: 'v2',
            title: 'Newton\'s Laws - One Shot',
            thumbnail: 'https://img.youtube.com/vi/bX7j-XgG8Y8/maxresdefault.jpg',
            duration: '45:30',
            subject: 'Physics',
            chapter: 'Laws of Motion'
        },
        {
            id: 'v3',
            title: 'VSEPR Theory Explained',
            thumbnail: 'https://img.youtube.com/vi/p9j8/maxresdefault.jpg',
            duration: '18:20',
            subject: 'Chemistry',
            chapter: 'Chemical Bonding'
        },
    ],

    /**
     * Get mock questions for a topic
     */
    getQuestions: (topic?: string): Question[] => [
        {
            id: 'q1',
            title: 'Evaluate ∫ x·ln(x) dx',
            content: 'This integration by parts problem appears in 40% of JEE Main exams. Find the indefinite integral of x times natural log of x.',
            subject: 'Mathematics',
            chapter: 'Integral Calculus'
        },
        {
            id: 'q2',
            title: 'Rotational Dynamics: Pulley System',
            content: 'Two masses 5kg and 3kg are connected over a frictionless pulley. Calculate the tension in the string considering the moment of inertia.',
            subject: 'Physics',
            chapter: 'Laws of Motion'
        },
        {
            id: 'q3',
            title: 'Hybridization of Xenon Compounds',
            content: 'Determine the hybridization and geometry of XeF4 and XeF6 using VSEPR theory.',
            subject: 'Chemistry',
            chapter: 'Chemical Bonding'
        },
        {
            id: 'q4',
            title: 'Complex Numbers: Locus Problems',
            content: 'Find the locus of a point z satisfying |z - 1| = |z + i|.',
            subject: 'Mathematics',
            chapter: 'Complex Numbers'
        },
        {
            id: 'q5',
            title: 'Thermodynamics: Carnot Engine',
            content: 'A Carnot engine operates between 300K and 600K. Calculate its efficiency and work done.',
            subject: 'Physics',
            chapter: 'Thermodynamics'
        },
    ],

    /**
     * Get mock user profile
     */
    getUser: () => ({
        id: 'mock_user_001',
        name: 'JEE Aspirant',
        email: 'aspirant@jee.edu',
        avatar_color: '#FF3000',
        target_exam: 'JEE Advanced 2025',
        streak_days: 12,
        total_doubts_asked: 47,
        total_doubts_solved: 42,
        mastery_score: 0.68,
        isPremium: false,
    }),

    /**
     * Get mastery stats per subject
     */
    getMasteryStats: () => ({
        Mathematics: { mastered: 8, learning: 4, locked: 3, average: 0.72 },
        Physics: { mastered: 6, learning: 7, locked: 4, average: 0.58 },
        Chemistry: { mastered: 5, learning: 6, locked: 7, average: 0.48 },
    }),

    /**
     * Get mock flashcards
     */
    getFlashcards: () => [
        {
            id: 'f1',
            front: 'What is the derivative of ln(x)?',
            back: '1/x',
            subject: 'Mathematics',
            chapter: 'Differential Calculus',
            mastery: 0.1
        },
        {
            id: 'f2',
            front: 'Unit of Capacitance?',
            back: 'Farad (F)',
            subject: 'Physics',
            chapter: 'Electrostatics',
            mastery: 0.2
        },
        {
            id: 'f3',
            front: 'General Formula of Alkanes?',
            back: 'CnH2n+2',
            subject: 'Chemistry',
            chapter: 'Hydrocarbons',
            mastery: 0.15
        }
    ],

    /**
     * Get mock inbox
     */
    getInbox: () => [
        {
            id: 'conv_1',
            type: 'direct',
            user: { id: 'mock_user_002', name: 'Arjun', avatar: 'https://ui-avatars.com/api/?name=Arjun' },
            last_message: 'Hey, did you solve the rotation problem?',
            timestamp: '2m ago',
            unread: true
        },
        {
            id: 'group_1',
            type: 'group',
            group_name: 'IIT Physics Legends',
            last_message: 'Priya: I used the momentum conservation here.',
            timestamp: '15m ago',
            unread: false
        }
    ],

    /**
     * Get mock messages for a conversation
     */
    getMessages: (convId: string) => [
        {
            id: 'm1',
            sender_id: 'mock_user_002',
            content: 'Check this integral result I found!',
            message_type: 'text',
            timestamp: new Date(Date.now() - 3600000).toISOString()
        },
        {
            id: 'm2',
            sender_id: 'mock_user_002',
            content: 'Solving ∫ x·ln(x) dx',
            message_type: 'asset',
            asset_id: 'q1',
            timestamp: new Date(Date.now() - 3500000).toISOString()
        },
        {
            id: 'm3',
            sender_id: 'mock_user_001',
            content: 'That\'s awesome! Help me with rotation now.',
            message_type: 'text',
            timestamp: new Date(Date.now() - 3400000).toISOString()
        }
    ],

    /**
     * Get mock friends
     */
    getFriends: () => [
        { id: 'mock_user_002', name: 'Arjun', status: 'Online', avatar: 'https://ui-avatars.com/api/?name=Arjun' },
        { id: 'mock_user_003', name: 'Priya', status: 'Offline', avatar: 'https://ui-avatars.com/api/?name=Priya' },
        { id: 'mock_user_004', name: 'Rahul', status: 'Away', avatar: 'https://ui-avatars.com/api/?name=Rahul' },
    ]
};

export default mockService;
