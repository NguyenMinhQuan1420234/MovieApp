import {View, Text, ImageBackground, Image} from 'react-native'
import React from 'react'
import {Tabs} from "expo-router";
import {images} from "@/constants/images";
import {icons} from "@/constants/icons";


const TabIcon = ({focused, icon, title}: any) => {
    if(focused) {
        return (
            <ImageBackground
                source={images.highlight}
                // Without this the image keeps its own size and is cut off by the pill.
                imageStyle={{ width: '100%', height: '100%' }}
                resizeMode="stretch"
                className="flex flex-row w-full max-w-[112px] h-full justify-center items-center rounded-full overflow-hidden"
            >
                <Image source={icon} tintColor="#151312" className="size-5" />
                <Text className="text-secondary text-base font-semibold ml-2">{title}</Text>
            </ImageBackground>
        )
    }

    return (
        <View className="size-full justify-center items-center rounded-full">
            <Image source={icon} tintColor="#A8B5DB" className="size-5" />
        </View>
    )
}

const _Layout = () => {
    return (
        <Tabs
            screenOptions={({ navigation }) => ({
                tabBarShowLabel: false,
                tabBarItemStyle: {
                    // The active tab gets a double share so its icon and label fit on narrow phones.
                    flex: navigation.isFocused() ? 2 : 1,
                    height: '100%',
                    justifyContent: 'center'
                },
                // React Navigation's default icon box is too small for the pill.
                tabBarIconStyle: { width: '100%', height: 40 },
                tabBarStyle: {
                    backgroundColor: '#0f0D23',
                    borderRadius: 50,
                    marginHorizontal: 20,
                    marginBottom: 36,
                    height: 52,
                    // The bar floats above the screen edge, so it needs no safe-area padding inside.
                    paddingBottom: 0,
                    position: 'absolute',
                    overflow: 'hidden',
                    borderWidth: 1,
                    borderColor: '#0f0d23'
                }
            })}
        >
        <Tabs.Screen
            name="index"
            options={{
                title: 'Home',
                headerShown: false,
                tabBarIcon: ({ focused }) => (
                    <TabIcon
                        focused={focused}
                        icon={icons.home}
                        title="Home"
                    />
                )
            }}
            />
        <Tabs.Screen
            name="search"
            options={{
                title: 'search',
                headerShown: false,
                tabBarIcon: ({ focused }) => (
                    <TabIcon
                        focused={focused}
                        icon={icons.search}
                        title="search"
                    />
                )
            }}
        />
        <Tabs.Screen
            name="saved"
            options={{
                title: 'saved',
                headerShown: false,
                tabBarIcon: ({ focused }) => (
                    <TabIcon
                        focused={focused}
                        icon={icons.save}
                        title="saved"
                    />
                )
            }}
        />
        <Tabs.Screen
            name="profile"
            options={{
                title: 'profile',
                headerShown: false,
                tabBarIcon: ({ focused }) => (
                    <TabIcon
                        focused={focused}
                        icon={icons.person}
                        title="profile"
                    />
                )
            }}
        />
        </Tabs>
    )
}
export default _Layout
