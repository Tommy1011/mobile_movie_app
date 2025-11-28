import LiquidGlass from '@/components/LiquidGlass';
import { icons } from '@/constants/icons';
import { sendMessageToAI } from '@/services/aiService';
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
    FlatList,
    Image,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

interface Message {
    _id: string | number;
    text: string;
    createdAt: Date;
    user: {
        _id: number;
        name: string;
        avatar?: string;
    };
    movie?: any;
}

const ChatScreen = () => {
    const [messages, setMessages] = useState<Message[]>([
        {
            _id: 1,
            text: "Hello! I'm Miwa AI. I can help you find the perfect movie. What are you in the mood for?",
            createdAt: new Date(),
            user: {
                _id: 2,
                name: 'Miwa AI',
                avatar: 'https://cdn-icons-png.flaticon.com/512/4712/4712027.png',
            },
        },
    ]);
    const [inputText, setInputText] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const flatListRef = useRef<FlatList>(null);

    const handleSend = async () => {
        if (!inputText.trim()) return;

        const userMsg: Message = {
            _id: Math.random().toString(),
            text: inputText,
            createdAt: new Date(),
            user: {
                _id: 1,
                name: 'User',
            },
        };

        setMessages((prev) => [userMsg, ...prev]);
        setInputText('');
        setIsTyping(true);

        try {
            const response = await sendMessageToAI(userMsg.text);
            setMessages((prev) => [response, ...prev]);
        } catch (error) {
            console.error('Error sending message:', error);
        } finally {
            setIsTyping(false);
        }
    };

    const renderMessage = ({ item }: { item: Message }) => {
        const isUser = item.user._id === 1;

        return (
            <Animated.View
                entering={isUser ? FadeInDown : FadeInUp}
                style={[
                    styles.messageContainer,
                    isUser ? styles.userMessageContainer : styles.aiMessageContainer,
                ]}
            >
                {!isUser && (
                    <Image source={{ uri: item.user.avatar }} style={styles.avatar} />
                )}

                <View style={{ maxWidth: '80%' }}>
                    <LiquidGlass
                        style={[
                            styles.bubble,
                            isUser ? styles.userBubble : styles.aiBubble,
                        ]}
                    >
                        <Text style={styles.messageText}>{item.text}</Text>
                    </LiquidGlass>

                    {item.movie && (
                        <Link href={`/movies/${item.movie.id}` as any} asChild>
                            <TouchableOpacity activeOpacity={0.8}>
                                <View style={styles.movieCard}>
                                    <Image
                                        source={{ uri: `https://image.tmdb.org/t/p/w500${item.movie.poster_path}` }}
                                        style={styles.moviePoster}
                                    />
                                    <View style={styles.movieInfo}>
                                        <Text style={styles.movieTitle}>{item.movie.title}</Text>
                                        <Text style={styles.movieRating}>⭐ {item.movie.vote_average.toFixed(1)}</Text>
                                    </View>
                                </View>
                            </TouchableOpacity>
                        </Link>
                    )}
                </View>
            </Animated.View>
        );
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#161622', '#000000']}
                style={StyleSheet.absoluteFill}
            />
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Miwa AI</Text>
                </View>

                <FlatList
                    ref={flatListRef}
                    data={messages}
                    renderItem={renderMessage}
                    keyExtractor={(item) => item._id.toString()}
                    inverted
                    contentContainerStyle={styles.listContent}
                />

                {isTyping && (
                    <View style={styles.typingContainer}>
                        <Text style={styles.typingText}>Miwa AI is typing...</Text>
                    </View>
                )}

                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
                >
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            value={inputText}
                            onChangeText={setInputText}
                            placeholder="Ask for a recommendation..."
                            placeholderTextColor="#999"
                            returnKeyType="send"
                            onSubmitEditing={handleSend}
                        />
                        <TouchableOpacity onPress={handleSend} style={styles.sendButton}>
                            <Image source={icons.search} style={styles.sendIcon} />
                        </TouchableOpacity>
                    </View>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#161622',
    },
    safeArea: {
        flex: 1,
    },
    header: {
        padding: 15,
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.1)',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'white',
    },
    listContent: {
        padding: 20,
        paddingBottom: 20,
    },
    messageContainer: {
        flexDirection: 'row',
        marginBottom: 20,
        alignItems: 'flex-end',
    },
    userMessageContainer: {
        justifyContent: 'flex-end',
    },
    aiMessageContainer: {
        justifyContent: 'flex-start',
    },
    avatar: {
        width: 36,
        height: 36,
        borderRadius: 18,
        marginRight: 10,
    },
    bubble: {
        padding: 15,
        borderRadius: 20,
    },
    userBubble: {
        borderBottomRightRadius: 5,
        backgroundColor: 'rgba(255, 156, 1, 0.2)', // Orange tint
    },
    aiBubble: {
        borderBottomLeftRadius: 5,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
    },
    messageText: {
        color: 'white',
        fontSize: 16,
    },
    inputContainer: {
        flexDirection: 'row',
        padding: 15,
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    input: {
        flex: 1,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 25,
        paddingHorizontal: 20,
        paddingVertical: 10,
        color: 'white',
        marginRight: 10,
    },
    sendButton: {
        backgroundColor: '#FF9C01',
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
    },
    sendIcon: {
        width: 20,
        height: 20,
        tintColor: 'white',
    },
    movieCard: {
        marginTop: 10,
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 12,
        overflow: 'hidden',
        flexDirection: 'row',
        alignItems: 'center',
    },
    moviePoster: {
        width: 60,
        height: 90,
    },
    movieInfo: {
        flex: 1,
        padding: 10,
    },
    movieTitle: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 14,
        marginBottom: 4,
    },
    movieRating: {
        color: '#FF9C01',
        fontSize: 12,
    },
    typingContainer: {
        paddingHorizontal: 20,
        paddingBottom: 10,
    },
    typingText: {
        color: '#999',
        fontSize: 12,
        fontStyle: 'italic',
    },
});

export default ChatScreen;
