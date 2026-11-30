


import { useState } from "react";
import {
    View,
    Text,
    Image as RNImage,
    Pressable,
    Modal,
    FlatList,
    Dimensions,
} from "react-native";

import { Heart, MapPin, X } from "lucide-react-native";

const { width, height } = Dimensions.get("window");

function PhotoMemoryCard() {
    const data = {
        title: "Beautiful Memories",
        date: "15 November 2026",
        location: "Mumbai, Maharashtra",
        images: [
            "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800",
            "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800",
            "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800",
            "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=800",
            "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800",
            "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800",
            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
            "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800",
            "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=800",
            "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800",
            "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800",
        ],
    };

    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

    return (
        <>
            <View className="bg-white rounded-2xl border border-[#EAE9E4] overflow-hidden">
                <View className="p-4 gap-3">
                    <View className="flex-row items-center justify-between">
                        <Text className="text-base font-bold text-[#303B35]">
                            {data.title}
                        </Text>

                        <Pressable className="p-2 rounded-full bg-[#F8F7F4]">
                            <Heart size={18} color="#C16D69" />
                        </Pressable>
                    </View>

                    {/* Photo Grid */}
                    <View className="flex-row flex-wrap gap-2">
                        {data.images.map((image, index) => (
                            <Pressable
                                key={index}
                                onPress={() => setSelectedIndex(index)}
                                className="w-[31.5%] aspect-square rounded-xl overflow-hidden"
                            >
                                <RNImage
                                    source={{ uri: image }}
                                    className="w-full h-full"
                                    resizeMode="cover"
                                />
                            </Pressable>
                        ))}
                    </View>

                    <View className="flex-row items-center justify-between">
                        <Text className="text-xs text-[#92968F]">
                            {data.date}
                        </Text>

                        <View className="flex-row items-center gap-1">
                            <MapPin size={14} color="#5876B8" />
                            <Text className="text-xs text-[#92968F]">
                                {data.location}
                            </Text>
                        </View>
                    </View>

                    <Text className="text-xs text-[#92968F]">
                        {data.images.length} photos
                    </Text>
                </View>
            </View>

            {/* Full Screen Viewer */}
            <Modal
                visible={selectedIndex !== null}
                animationType="fade"
                statusBarTranslucent
                onRequestClose={() => setSelectedIndex(null)}
            >
                <View className="flex-1 bg-black">
                    <Pressable
                        onPress={() => setSelectedIndex(null)}
                        className="absolute top-12 right-5 z-10 bg-white/20 p-3 rounded-full"
                    >
                        <X size={24} color="white" />
                    </Pressable>

                    {selectedIndex !== null && (
                        <FlatList
                            data={data.images}
                            horizontal
                            pagingEnabled
                            initialScrollIndex={selectedIndex}
                            getItemLayout={(_, index) => ({
                                length: width,
                                offset: width * index,
                                index,
                            })}
                            keyExtractor={(_, index) => index.toString()}
                            showsHorizontalScrollIndicator={false}
                            renderItem={({ item }) => (
                                <View
                                    className="items-center justify-center"
                                    style={{ width, height }}
                                >
                                    <RNImage
                                        source={{ uri: item }}
                                        style={{ width, height: height * 0.8 }}
                                        resizeMode="contain"
                                    />
                                </View>
                            )}
                            onMomentumScrollEnd={(event) => {
                                const index = Math.round(
                                    event.nativeEvent.contentOffset.x / width
                                );
                                setSelectedIndex(index);
                            }}
                        />
                    )}

                    {selectedIndex !== null && (
                        <Text className="absolute bottom-12 self-center text-white text-sm">
                            {selectedIndex + 1} / {data.images.length}
                        </Text>
                    )}
                </View>
            </Modal>
        </>
    );
}

export default PhotoMemoryCard;
