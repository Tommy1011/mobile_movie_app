import { LinearGradient } from 'expo-linear-gradient';
import { ImageBackground, KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface AuthBackgroundProps {
    children: React.ReactNode;
}

const AuthBackground = ({ children }: AuthBackgroundProps) => {
    return (
        <View className="flex-1 bg-primary">
            <ImageBackground
                source={{ uri: 'https://image.tmdb.org/t/p/original/p1F51Lvj3sMopG948F5HsBbl43C.jpg' }} // Thor: Love and Thunder backdrop for cinematic feel
                className="flex-1 justify-center"
                resizeMode="cover"
            >
                <LinearGradient
                    colors={['rgba(22, 22, 34, 0.8)', '#161622']}
                    className="absolute inset-0"
                />
                <SafeAreaView className="flex-1">
                    <KeyboardAvoidingView
                        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                        className="flex-1"
                    >
                        <ScrollView
                            contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
                            showsVerticalScrollIndicator={false}
                        >
                            <View className="w-full justify-center px-4 my-6 min-h-[85vh]">
                                {children}
                            </View>
                        </ScrollView>
                    </KeyboardAvoidingView>
                </SafeAreaView>
            </ImageBackground>
        </View>
    );
};

export default AuthBackground;
