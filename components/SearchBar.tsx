import {View, Image, TextInput, Pressable} from 'react-native'
import React from 'react'
import {icons} from "@/constants/icons";

interface Props {
    placeholder: string;
    onPress?: () => void;
}

// A button that looks like a search field. Typing happens on the Search screen.
const SearchBar = ({placeholder, onPress}: Props) => {
    return (
        <Pressable
            testID="search-bar"
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel={placeholder}
            className="flex-row items-center bg-dark-200 rounded-full px-5 py-4"
        >
            <Image source={icons.search} className="size-5" resizeMode="contain" tintColor="#AB8BFF" />
            {/* Lets taps on the text field reach the button and keeps the keyboard closed. */}
            <View className="flex-1 ml-2 pointer-events-none">
                <TextInput
                    placeholder={placeholder}
                    value=""
                    editable={false}
                    tabIndex={-1}
                    placeholderTextColor="#A8B5DB"
                    className="text-white"
                />
            </View>
        </Pressable>
    )
}
export default SearchBar
