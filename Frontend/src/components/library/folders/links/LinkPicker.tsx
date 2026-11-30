
import { useState } from "react";
import { Text, View, Pressable, TextInput, Modal, Alert, } from "react-native";
import { Link, X } from "lucide-react-native";

type SavedLink = {
    title: string;
    url: string;
};

type LinkPickerProps = {
    onLinksSelected: (links: SavedLink[]) => void;
};

function LinkPicker({ onLinksSelected }: LinkPickerProps) {

    const [modalVisible, setModalVisible] = useState(false);

    const [title, setTitle] = useState("");
    const [url, setUrl] = useState("");
    const [links, setLinks] = useState<SavedLink[]>([]);

    const saveLink = () => {
        if (!title.trim() || !url.trim()) {
            Alert.alert("Required", "Please enter link title and URL.");
            return;
        }

        let formattedUrl = url.trim();

        if (!/^https?:\/\//i.test(formattedUrl)) {
            formattedUrl = `https://${formattedUrl}`;
        }

        const newLink = {
            title: title.trim(),
            url: formattedUrl
        };

        setLinks((previous) => [...previous, newLink]);

        const updatedLinks = [...links, newLink];
        setLinks(updatedLinks);
        onLinksSelected(updatedLinks);

        setTitle("");
        setUrl("");
        setModalVisible(false);
    };

    return (
        <View>
            {/* Links Icon */}
            <Pressable
                onPress={() => setModalVisible(true)}
                className="items-center gap-2"
            >
                <View className="bg-[#D1FAE5] p-3 rounded-xl">
                    <Link size={22} color="#059669" />
                </View>

                <Text className="text-xs text-[#777184]">Links</Text>
            </Pressable>

            {/* Saved Links */}
            {links.map((item, index) => (
                <View
                    key={`${item.url}-${index}`}
                    className="bg-[#F0FDF4] p-3 rounded-xl mt-3"
                >
                    <Text className="text-sm font-semibold text-[#252334]">
                        {item.title}
                    </Text>

                    <Text className="text-xs text-[#059669] mt-1">
                        {item.url}
                    </Text>
                </View>
            ))}

            {/* Link Modal */}
            <Modal
                visible={modalVisible}
                transparent
                animationType="fade"
                onRequestClose={() => setModalVisible(false)}
            >
                <View className="flex-1 bg-black/50 justify-center items-center px-5">

                    <View className="bg-white w-full rounded-2xl p-5">

                        {/* Modal Header */}
                        <View className="flex-row justify-between items-center mb-5">
                            <Text className="text-lg font-semibold text-[#252334]">
                                Add a Link
                            </Text>

                            <Pressable onPress={() => setModalVisible(false)}>
                                <X size={22} color="#777184" />
                            </Pressable>
                        </View>

                        {/* Link Title */}
                        <Text className="text-sm font-medium text-[#252334] mb-2">
                            Link Title
                        </Text>

                        <TextInput
                            placeholder="Enter link title"
                            value={title}
                            onChangeText={setTitle}
                            className="border border-[#E4DDF0] rounded-xl px-4 py-3 mb-4 text-[#252334]"
                        />

                        {/* URL */}
                        <Text className="text-sm font-medium text-[#252334] mb-2">
                            URL
                        </Text>

                        <TextInput
                            placeholder="https://example.com"
                            value={url}
                            onChangeText={setUrl}
                            keyboardType="url"
                            autoCapitalize="none"
                            className="border border-[#E4DDF0] rounded-xl px-4 py-3 mb-4 text-[#252334]"
                        />

                        {/* Add Link Button */}
                        <Pressable
                            onPress={saveLink}
                            className="bg-[#536B59] rounded-xl py-3 items-center"
                        >
                            <Text className="text-white font-semibold">
                                Add Link
                            </Text>
                        </Pressable>

                        {/* Cancel Button */}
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
        </View>
    );
}

export default LinkPicker;

