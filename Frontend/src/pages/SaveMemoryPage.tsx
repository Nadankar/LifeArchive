import { Text, TextInput, View, ScrollView, Pressable, Modal } from "react-native";
import { Heart, ImagePlus, Save, } from "lucide-react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Platform } from "react-native";
import { Picker } from "@react-native-picker/picker";

import PhotoPicker from "@/components/library/folders/photos/PhotoPicker";
import DocumentPicker from "@/components/library/folders/documents/FilePicker";
import AudioPicker from "@/components/library/folders/audio/AudioPicker";
import VideoPicker from "@/components/library/folders/video/VideoPicker";
import LinkPicker from "@/components/library/folders/links/LinkPicker";

import * as ImagePicker from "expo-image-picker";
import * as ExpoDocumentPicker from "expo-document-picker";

import { useState } from "react";

type SavedLink = {
    title: string;
    url: string
};

function SaveMemoryPage() {
    const [modalVisible, setModalVisible] = useState(false);

    const [photos, setPhotos] = useState<ImagePicker.ImagePickerAsset[]>([]);
    const [audioFiles, setAudioFiles] = useState<ExpoDocumentPicker.DocumentPickerAsset[]>([]);
    const [files, setFiles] = useState<ExpoDocumentPicker.DocumentPickerAsset[]>([]);
    const [videoFiles, setVideoFiles] = useState<ExpoDocumentPicker.DocumentPickerAsset[]>([]);
    const [links, setLinks] = useState<SavedLink[]>([]);

    const [memorytTitle, setMemoryTitle] = useState("");
    const [description, setDescription] = useState("");
    const [memoryDate, setMemoryDate] = useState("");
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [memoryType, setMemoryType] = useState("");
    const [location, setLocation] = useState("");
    const [showCategories, setShowCategories] = useState(false);

    const categories = [
        "Personal",
        "Family",
        "Travel",
        "Education",
        "Celebration",
        "Other",
    ];


    return (
        <>
            <ScrollView
                className="flex-1 bg-[#F8F7F4]"
                contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
            >
                {/* Header */}
                <View className="mb-7">
                    <View className="flex-row gap-2 ">
                        <Text className="text-2xl font-bold text-[#252334] ">
                            Save a Memory
                        </Text>
                        <Heart size={24} color="red" className="mt-2" />
                    </View>

                    <Text className="text-sm text-[#777184] mt-2">
                        Capture the moments you want to remember.
                    </Text>
                </View>

                {/* Memory Title */}
                <View className="mb-5">
                    <Text className="text-sm font-semibold text-[#252334] mb-2">
                        Memory Title
                    </Text>

                    <TextInput
                        placeholder="e.g. My birthday celebration"
                        placeholderTextColor="#A39CAD"
                        className="bg-white border border-[#E4DDF0] rounded-xl px-4 py-4 text-[#252334]"
                        value={memorytTitle}
                        onChangeText={setMemoryTitle}
                    />
                </View>


                {/* Description */}
                <View className="mb-5">
                    <Text className="text-sm font-semibold text-[#252334] mb-2">
                        Description
                    </Text>

                    <TextInput
                        placeholder="Add a short description..."
                        placeholderTextColor="#A39CAD"
                        multiline
                        numberOfLines={4}
                        textAlignVertical="top"
                        className="bg-white border border-[#E4DDF0] rounded-xl px-4 py-4 min-h-[100px] text-[#252334]"
                        value={description}
                        onChangeText={setDescription}
                    />
                </View>

                {/* Memory Category */}
                <View className="mb-5 w-1/2">
                    <Text className="text-sm font-semibold text-[#252334] mb-2">
                        Memory Category
                    </Text>

                    <View className="bg-white border border-[#E4DDF0] rounded-xl overflow-hidden">
                        <Picker
                            selectedValue={memoryType}
                            onValueChange={(itemValue) => setMemoryType(itemValue)}
                            style={{ color: memoryType ? "#2d2b3d" : "#A39CAD", padding:12 }}
                        >
                            <Picker.Item label="Select category" value="" />
                            <Picker.Item label="Personal" value="Personal" />
                            <Picker.Item label="Family" value="Family" />
                            <Picker.Item label="Travel" value="Travel" />
                            <Picker.Item label="Education" value="Education" />
                            <Picker.Item label="Celebration" value="Celebration" />
                            <Picker.Item label="Other" value="Other" />
                        </Picker>
                    </View>
                </View>

                {/* Location */}
                <View className="mb-5">
                    <Text className="text-sm font-semibold text-[#252334] mb-2">
                        Location
                    </Text>

                    <TextInput
                        placeholder="Where was this memory created?"
                        placeholderTextColor="#A39CAD"
                        value={location}
                        onChangeText={setLocation}
                        className="bg-white border border-[#E4DDF0] rounded-xl px-4 py-4 text-[#252334]"
                    />
                </View>

                {/* Memory Date */}
                <View className="mb-5">
                    <Text className="text-sm font-semibold text-[#252334] mb-2">
                        Memory Date
                    </Text>

                    {Platform.OS === "web" ? (
                        <View className="bg-white border border-[#E4DDF0] rounded-xl px-4 py-4 flex-row justify-between items-center">
                            <input
                                type="date"
                                value={memoryDate}
                                max={new Date().toISOString().split("T")[0]}
                                onChange={(event) => setMemoryDate(event.target.value)}
                                style={{
                                    flex: 1,
                                    border: "none",
                                    outline: "none",
                                    background: "transparent",
                                    color: memoryDate ? "#252334" : "#A39CAD",
                                    fontSize: 14,
                                    fontFamily: "inherit",
                                }}
                            />

                        </View>
                    ) : (
                        <>
                            <Pressable
                                onPress={() => setShowDatePicker(true)}
                                className="bg-white border border-[#E4DDF0] rounded-xl px-4 py-4 flex-row justify-between items-center"
                            >
                                <Text className={memoryDate ? "text-[#252334]" : "text-[#A39CAD]"}>
                                    {memoryDate || "Select memory date"}
                                </Text>

                            </Pressable>

                            {showDatePicker && (
                                <DateTimePicker
                                    value={memoryDate ? new Date(memoryDate + "T12:00:00") : new Date()}
                                    mode="date"
                                    display="default"
                                    maximumDate={new Date()}
                                    onChange={(event, selectedDate) => {
                                        setShowDatePicker(false);

                                        if (selectedDate) {
                                            const year = selectedDate.getFullYear();
                                            const month = String(selectedDate.getMonth() + 1).padStart(2, "0");
                                            const day = String(selectedDate.getDate()).padStart(2, "0");

                                            setMemoryDate(`${year}-${month}-${day}`);
                                        }
                                    }}
                                />
                            )}
                        </>
                    )}
                </View>

                {/* Attachments */}
                <View className="mb-7">
                    <Text className="text-sm font-semibold text-[#252334] mb-2">
                        Attachments
                    </Text>

                    <View className="bg-white border border-dashed border-[#B9A8D9] rounded-2xl p-5">
                        <View className="items-center mb-5">
                            <View className="bg-[#F0ECF8] p-4 rounded-full mb-3">
                                <ImagePlus size={27} color="#8B72C7" />
                            </View>

                            <Text className="text-[#252334] font-semibold">
                                Add your memory files
                            </Text>

                            <Text className="text-xs text-[#777184] mt-1 text-center">
                                Keep photos, recordings and other things connected to this moment.
                            </Text>
                        </View>

                        <View className="flex-row justify-around">
                            <PhotoPicker onPhotosSelected={setPhotos} />

                            <AudioPicker onAudioSelected={setAudioFiles} />

                            <DocumentPicker onFilesSelected={setFiles} />

                            <LinkPicker onLinksSelected={setLinks} />

                            <VideoPicker onVideoSelected={setVideoFiles} />

                        </View>
                    </View>
                </View>

                {/* Save Button */}
                <Pressable
                    onPress={() => setModalVisible(true)}
                    className="bg-[#8B72C7] rounded-xl py-4 flex-row justify-center items-center gap-2 active:opacity-80"
                >
                    <Save size={19} color="white" />
                    <Text className="text-white font-semibold text-base">
                        Save Memory
                    </Text>
                </Pressable>
                <Modal
                    visible={modalVisible}
                    transparent
                    animationType="fade"
                    onRequestClose={() => setModalVisible(false)}
                >
                    <View className="flex-1 bg-black/50 justify-center items-center px-5">
                        <View className="bg-white w-full rounded-2xl p-5">

                            <Text className="text-lg font-semibold text-[#252334] mb-2">
                                Save Memory
                            </Text>

                            <Text className="text-sm text-[#777184] mb-5">
                                Would you also like to save this memory's text as a note?
                            </Text>

                            <Pressable
                                onPress={() => {
                                    setModalVisible(false);
                                    // Save as Note functionality will be added later
                                }}
                                className="bg-[#536B59] rounded-xl py-3 items-center mb-3"
                            >
                                <Text className="text-white font-semibold">
                                    Save as Note
                                </Text>
                            </Pressable>

                            <Pressable
                                onPress={() => {
                                    setModalVisible(false);
                                    // Save Memory functionality will be added later
                                }}
                                className="bg-[#8B72C7] rounded-xl py-3 items-center"
                            >
                                <Text className="text-white font-semibold">
                                    Save Memory Only
                                </Text>
                            </Pressable>

                            <Pressable
                                onPress={() => setModalVisible(false)}
                                className="py-3 items-center"
                            >
                                <Text className="text-[#777184] font-medium">
                                    Cancel
                                </Text>
                            </Pressable>

                        </View>
                    </View>
                </Modal>

                <Text className="text-center text-xs text-[#777184] mt-5">
                    Every little moment deserves to be remembered. ♡
                </Text>
            </ScrollView>
        </>
    )
}

export default SaveMemoryPage;

