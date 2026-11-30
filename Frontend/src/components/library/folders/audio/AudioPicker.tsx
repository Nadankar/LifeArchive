import { Text, View, Pressable } from "react-native";
import { Mic } from "lucide-react-native";
import * as ExpoDocumentPicker from "expo-document-picker";
import { useState } from "react";

type AudioPickerProps={
    onAudioSelected:(audioFiles:ExpoDocumentPicker.DocumentPickerAsset[])=>void;
};

function AudioPicker({onAudioSelected}:AudioPickerProps) {

    const [audioFiles,setAudioFiles]=useState<ExpoDocumentPicker.DocumentPickerAsset[]>([]);

    const pickAudio=async()=>{
        const result=await ExpoDocumentPicker.getDocumentAsync({
            type:"audio/*",
            multiple:true,
            copyToCacheDirectory:true,
        });

        if(!result.canceled){
            const selectedAudio=[...audioFiles,...result.assets];
            setAudioFiles(selectedAudio);
            onAudioSelected(selectedAudio);
        }
    }

    return (
        <>
            <Pressable onPress={pickAudio} className="items-center gap-2">
                <View className="bg-[#FCE7F3] p-3 rounded-xl">
                    <Mic size={22} color="#DB2777" />
                </View>
                <Text className="text-xs text-[#777184]">Audio</Text>
                {
                    audioFiles.map((audio,index)=>(
                        <Text key={`${audio.uri}-${index}`} className="text-xs">
                            {audio.name}
                        </Text>

                    ))
                }
            </Pressable>
        </>
    )
}

export default AudioPicker;