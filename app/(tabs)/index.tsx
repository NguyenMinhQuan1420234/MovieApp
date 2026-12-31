import {Image, ScrollView, View} from "react-native";
import {images} from "@/constants/images";
import {icons} from "@/constants/icons";
import SearchBar from "@/components/SearchBar";
import {useRouter} from "expo-router";

export default function Index() {
    const router = useRouter();

  return (
    <View testID="home-screen" className="flex-1 bg-primary">
      {/* "!" lets these sizes win over the image file's own size, which web applies inline. */}
      <Image source={images.bg} className="absolute !w-full z-0" resizeMode="stretch" />
      <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false}
                  contentContainerStyle={{minHeight: "100%", paddingBottom: 10}}>
        <Image source={icons.logo} className="!w-12 !h-10 mt-20 mb-5 mx-auto" resizeMode="contain" />
          <View className="flex-1 mt-5">
              <SearchBar
                onPress={() => router.push("/search")}
                placeholder={"Search for a movie"}
              />
           </View>
      </ScrollView>
    </View>
  );
};
