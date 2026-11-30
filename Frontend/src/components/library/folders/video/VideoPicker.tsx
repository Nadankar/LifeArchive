import { Text, View, Pressable } from "react-native";
import { Video } from "lucide-react-native";
import * as ExpoDocumentPicker from "expo-document-picker";
import { useState } from "react";

type VideoPickerprops={
    onVideoSelected:(videoFiles:ExpoDocumentPicker.DocumentPickerAsset[])=>void;
}

function VideoPicker({onVideoSelected}:VideoPickerprops) {
    const [videoFiles, setVideoFiles] = useState<ExpoDocumentPicker.DocumentPickerAsset[]>([]);

    const pickVideo = async () => {
        const result = await ExpoDocumentPicker.getDocumentAsync({
            type: "video/*",
            multiple: true,
            copyToCacheDirectory: true,
        });

        if (!result.canceled) {
            const selectedVideo=[...videoFiles,...result.assets];
            setVideoFiles(selectedVideo);
            onVideoSelected(selectedVideo);
        }
    };

    return (
        <>
            <Pressable onPress={pickVideo} className="items-center gap-2">
                <View className="bg-[#FCE7F3] p-3 rounded-xl">
                    <Video size={22} color="#DB2777" />
                </View>

                <Text className="text-xs text-[#777184]">Videos</Text>

                {videoFiles.map((video, index) => (
                    <Text key={`${video.uri}-${index}`} className="text-xs">
                        {video.name}
                    </Text>
                ))}
            </Pressable>
        </>
    );
}

export default VideoPicker;