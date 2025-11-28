import { icons } from '@/constants/icons';
import { Badge, incrementStat } from '@/services/badgeService';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import React, { useState } from 'react';
import { Image, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import BadgeModal from './BadgeModal';
import LiquidGlass from './LiquidGlass';

interface TriviaModalProps {
    visible: boolean;
    onClose: () => void;
}

const questions = [
    {
        question: "Which movie features the quote 'Here's looking at you, kid'?",
        options: ["Casablanca", "Citizen Kane", "Gone with the Wind", "The Godfather"],
        answer: "Casablanca",
    },
    {
        question: "Who directed 'Inception'?",
        options: ["Steven Spielberg", "Christopher Nolan", "Martin Scorsese", "Quentin Tarantino"],
        answer: "Christopher Nolan",
    },
    {
        question: "What is the highest-grossing movie of all time (unadjusted)?",
        options: ["Avatar", "Avengers: Endgame", "Titanic", "Star Wars: The Force Awakens"],
        answer: "Avatar",
    },
];

const TriviaModal: React.FC<TriviaModalProps> = ({ visible, onClose }) => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

    const [badgeModalVisible, setBadgeModalVisible] = useState(false);
    const [newBadge, setNewBadge] = useState<Badge | null>(null);

    const question = questions[currentQuestionIndex];

    const checkBadge = async () => {
        const badge = await incrementStat('trivia_wins');
        if (badge) {
            setNewBadge(badge);
            setBadgeModalVisible(true);
        }
    };

    const handleOptionSelect = (option: string) => {
        setSelectedOption(option);
        const correct = option === question.answer;
        setIsCorrect(correct);

        if (correct) {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            checkBadge();
        } else {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        }

        setTimeout(() => {
            if (currentQuestionIndex < questions.length - 1) {
                setCurrentQuestionIndex(prev => prev + 1);
                setSelectedOption(null);
                setIsCorrect(null);
            } else {
                onClose();
                // Reset for next time
                setCurrentQuestionIndex(0);
                setSelectedOption(null);
                setIsCorrect(null);
            }
        }, 1500);
    };

    return (
        <Modal
            animationType="fade"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <View style={styles.centeredView}>
                <BlurView intensity={90} tint="dark" style={StyleSheet.absoluteFill} />

                <LiquidGlass style={styles.modalView}>
                    <View style={styles.header}>
                        <Text style={styles.title}>Daily Trivia</Text>
                        <TouchableOpacity onPress={onClose}>
                            <Image source={icons.search} style={styles.closeIcon} />
                        </TouchableOpacity>
                    </View>

                    <Text style={styles.questionText}>{question.question}</Text>

                    <View style={styles.optionsContainer}>
                        {question.options.map((option, index) => (
                            <TouchableOpacity
                                key={index}
                                style={[
                                    styles.optionButton,
                                    selectedOption === option && (isCorrect ? styles.correctOption : styles.wrongOption),
                                    selectedOption && option === question.answer && styles.correctOption, // Show correct answer if wrong
                                ]}
                                onPress={() => !selectedOption && handleOptionSelect(option)}
                                activeOpacity={0.8}
                            >
                                <Text style={styles.optionText}>{option}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    <Text style={styles.progressText}>
                        Question {currentQuestionIndex + 1} of {questions.length}
                    </Text>
                </LiquidGlass>
            </View>

            <BadgeModal
                visible={badgeModalVisible}
                badge={newBadge}
                onClose={() => setBadgeModalVisible(false)}
            />
        </Modal>
    );
};

const styles = StyleSheet.create({
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modalView: {
        width: '100%',
        borderRadius: 20,
        padding: 20,
        alignItems: 'center',
    },
    header: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FF9C01',
    },
    closeIcon: {
        width: 24,
        height: 24,
        tintColor: 'white',
    },
    questionText: {
        fontSize: 18,
        color: 'white',
        textAlign: 'center',
        marginBottom: 30,
        lineHeight: 26,
    },
    optionsContainer: {
        width: '100%',
        gap: 12,
    },
    optionButton: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    correctOption: {
        backgroundColor: 'rgba(76, 175, 80, 0.3)',
        borderColor: '#4CAF50',
    },
    wrongOption: {
        backgroundColor: 'rgba(244, 67, 54, 0.3)',
        borderColor: '#F44336',
    },
    optionText: {
        color: 'white',
        fontSize: 16,
        textAlign: 'center',
    },
    progressText: {
        color: '#999',
        marginTop: 20,
        fontSize: 12,
    },
});

export default TriviaModal;
