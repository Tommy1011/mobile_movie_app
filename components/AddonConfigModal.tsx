import { AddonConfig, AddonManifest } from '@/types/addon';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from 'react';
import { Modal, ScrollView, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface AddonConfigModalProps {
    visible: boolean;
    addon: AddonManifest | null;
    currentConfig: AddonConfig;
    onSave: (config: AddonConfig) => void;
    onClose: () => void;
}

export default function AddonConfigModal({ visible, addon, currentConfig, onSave, onClose }: AddonConfigModalProps) {
    const [config, setConfig] = useState<AddonConfig>(currentConfig);

    useEffect(() => {
        setConfig(currentConfig);
    }, [currentConfig, visible]);

    const handleSave = () => {
        onSave(config);
        onClose();
    };

    if (!addon || !addon.configSchema) return null;

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
        >
            <View className="flex-1 bg-black/80 justify-center items-center px-5">
                <BlurView intensity={20} tint="dark" className="w-full max-w-md rounded-3xl overflow-hidden">
                    <View className="bg-[#1a1a2e]/95 p-6">
                        {/* Header */}
                        <View className="mb-6">
                            <Text className="text-2xl font-bold text-white mb-2">
                                {addon.icon} {addon.name}
                            </Text>
                            <Text className="text-gray-400 text-sm">
                                Configure addon settings
                            </Text>
                        </View>

                        {/* Config Fields */}
                        <ScrollView className="max-h-96 mb-6">
                            {Object.entries(addon.configSchema).map(([key, schema]) => (
                                <View key={key} className="mb-5">
                                    <Text className="text-white font-semibold mb-2">
                                        {schema.label}
                                    </Text>
                                    {schema.description && (
                                        <Text className="text-gray-400 text-xs mb-3">
                                            {schema.description}
                                        </Text>
                                    )}

                                    {schema.type === 'string' && (
                                        <TextInput
                                            value={config[key] || schema.default || ''}
                                            onChangeText={(value) => setConfig({ ...config, [key]: value })}
                                            placeholder={schema.default || ''}
                                            placeholderTextColor="#666"
                                            className="bg-white/10 text-white px-4 py-3 rounded-xl border border-white/20"
                                        />
                                    )}

                                    {schema.type === 'boolean' && (
                                        <View className="flex-row items-center justify-between bg-white/10 px-4 py-3 rounded-xl border border-white/20">
                                            <Text className="text-gray-300">
                                                {config[key] !== undefined ? (config[key] ? 'Enabled' : 'Disabled') : (schema.default ? 'Enabled' : 'Disabled')}
                                            </Text>
                                            <Switch
                                                value={config[key] !== undefined ? config[key] : schema.default}
                                                onValueChange={(value) => setConfig({ ...config, [key]: value })}
                                                trackColor={{ false: '#444', true: '#FF9C01' }}
                                                thumbColor={config[key] ? '#fff' : '#f4f3f4'}
                                            />
                                        </View>
                                    )}

                                    {schema.type === 'select' && schema.options && (
                                        <View className="space-y-2">
                                            {schema.options.map((option) => (
                                                <TouchableOpacity
                                                    key={option.value}
                                                    onPress={() => setConfig({ ...config, [key]: option.value })}
                                                    className={`px-4 py-3 rounded-xl border ${(config[key] || schema.default) === option.value
                                                            ? 'bg-secondary/20 border-secondary'
                                                            : 'bg-white/10 border-white/20'
                                                        }`}
                                                >
                                                    <Text className={`${(config[key] || schema.default) === option.value
                                                            ? 'text-secondary font-semibold'
                                                            : 'text-gray-300'
                                                        }`}>
                                                        {option.label}
                                                    </Text>
                                                </TouchableOpacity>
                                            ))}
                                        </View>
                                    )}
                                </View>
                            ))}
                        </ScrollView>

                        {/* Actions */}
                        <View className="flex-row gap-3">
                            <TouchableOpacity
                                onPress={onClose}
                                className="flex-1"
                                activeOpacity={0.8}
                            >
                                <View className="py-3 rounded-xl items-center border border-gray-600">
                                    <Text className="text-gray-300 font-semibold">Cancel</Text>
                                </View>
                            </TouchableOpacity>

                            <TouchableOpacity
                                onPress={handleSave}
                                className="flex-1"
                                activeOpacity={0.8}
                            >
                                <LinearGradient
                                    colors={['#FF9C01', '#FF8E01']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    className="py-3 rounded-xl items-center"
                                >
                                    <Text className="text-primary font-bold">Save Changes</Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        </View>
                    </View>
                </BlurView>
            </View>
        </Modal>
    );
}
