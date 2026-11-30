import { Text, View, Pressable ,Image} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { Camera } from "lucide-react-native";

 type PhotoPickerProps={
        onPhotosSelected:(photos:ImagePicker.ImagePickerAsset[])=>void;
};


function PhotoPicker({onPhotosSelected}:PhotoPickerProps) {
    
    const [photos, setPhotos] = useState<ImagePicker.ImagePickerAsset[]>([]);

    const pickPhotos = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ["images"],
            allowsMultipleSelection: true,
            quality: 1,
        });

        if (!result.canceled) {
            const selectedPhotos=[...photos,...result.assets];
            setPhotos(selectedPhotos);
            onPhotosSelected(selectedPhotos);
        }
    };

   

    return (
        <>
            <Pressable onPress={pickPhotos} className="items-center gap-2">
                <View className="bg-[#F0ECF8] p-3 rounded-xl">
                    <Camera size={22} color="#8B72C7" />
                </View>
                <Text className="text-xs text-[#777184]">Photos</Text>
            </Pressable>
            {photos.length > 0 && (
                <View className="flex-row flex-wrap gap-3 mt-5">
                    {photos.map((photo, index) => (
                        <Image
                            key={`${photo.uri}-${index}`}
                            source={{ uri: photo.uri }}
                            className="w-20 h-20 rounded-xl"
                        />
                    ))}
                </View>
            )}
        </>
    )


}

export default PhotoPicker;