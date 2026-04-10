// navigation/CustomTabBar.tsx
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { View, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import MiniPlayer from "../components/MiniPlayer";

export default function CustomTabBar({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  return (
    <View>
      <MiniPlayer />
      <View
        style={{
          flexDirection: "row",
          backgroundColor: "#121212",
          borderTopWidth: 1,
          borderTopColor: "#282828",
          height: 60,
          paddingBottom: 8,
        }}
      >
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          let iconName: any;
          if (route.name === "Home")
            iconName = isFocused ? "home" : "home-outline";
          else if (route.name === "Search")
            iconName = isFocused ? "search" : "search-outline";
          else if (route.name === "Feed")
            iconName = isFocused ? "newspaper" : "newspaper-outline";
          else if (route.name === "Library")
            iconName = isFocused ? "library" : "library-outline";

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Ionicons
                name={iconName}
                size={24}
                color={isFocused ? "#8B5CF6" : "#666"}
              />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}
