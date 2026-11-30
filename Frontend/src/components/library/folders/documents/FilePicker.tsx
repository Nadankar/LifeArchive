import { Text, View, Pressable } from "react-native";
import { File } from "lucide-react-native";
import * as ExpoDocumentPicker from "expo-document-picker";
import { useState } from "react";

type FilePickerProps={
    onFilesSelected:(files:ExpoDocumentPicker.DocumentPickerAsset[])=>void;
};

function FilesPicker({onFilesSelected}:FilePickerProps) {
    const [files, setFiles] = useState<ExpoDocumentPicker.DocumentPickerAsset[]>([]);

    const pickFiles = async () => {
        const result = await ExpoDocumentPicker.getDocumentAsync({
            type: [
                "application/pdf",
                "application/msword",
                "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                "text/plain"
            ],
            multiple: true,
            copyToCacheDirectory: true,
        });

        if (!result.canceled) {
            const selectedFiles=[...files,...result.assets];
            setFiles(selectedFiles);
            onFilesSelected(selectedFiles);
        }
    };

    return (
        <>
            <Pressable onPress={pickFiles} className="items-center gap-2">
                <View className="bg-[#DBEAFE] p-3 rounded-xl">
                    <File size={22} color="#2563EB" />
                </View>

                <Text className="text-xs text-[#777184]">Files</Text>

                {files.map((file, index) => (
                    <Text key={`${file.uri}-${index}`} className="text-xs">
                        {file.name}
                    </Text>
                ))}
            </Pressable>
        </>
    );
}

export default FilesPicker;
