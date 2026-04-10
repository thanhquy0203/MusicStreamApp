// App.tsx
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { View, ActivityIndicator } from "react-native";
import type { Artist } from "./types";

// Auth Screens
import WelcomeScreen from "./Screen/WelcomeScreen";
import LoginScreen from "./Screen/LoginScreen";
import SignupScreen from "./Screen/SignupScreen";

// Main Screens
import HomeScreen from "./Screen/HomeScreen";
import SearchScreen from "./Screen/SearchScreen";
import FeedScreen from "./Screen/FeedScreen";
import LibraryScreen from "./Screen/LibraryScreen";
import PlayerScreen from "./Screen/PlayerScreen";

// Premium Screens
import PremiumWelcomeScreen from "./Screen/PremiumWelcomeScreen";
import PremiumSubscriptionScreen from "./Screen/PremiumScreen";
import UploadTrackScreen from "./Screen/UploadTrackScreen";

//
import ArtistScreen from "./Screen/ArtistScreen";
import ProfileScreen from "./Screen/ProfileScreen";


export type RootStackParamList = {
  Welcome: undefined;
  Login: undefined;
  Signup: undefined;
  MainTabs: undefined;
  Player: { track: Track };
  PremiumWelcome: undefined;
  PremiumSubscription: undefined;
  UploadTrackScreen: undefined;
  Artist: { artist: Artist };
  ProfileScreen: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Search: undefined;
  Feed: undefined;
  Library: undefined;
};

export type Track = {
  id: string;
  title: string;
  artist: string;
  plays: string;
  duration: string;
  image: any;
  audioFileUrl?: string;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#121212",
          borderTopColor: "#282828",
          height: 60,
          paddingBottom: 8,
        },
        tabBarActiveTintColor: "#8B5CF6",
        tabBarInactiveTintColor: "#666",
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = "home";

          if (route.name === "Home") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "Search") {
            iconName = focused ? "search" : "search-outline";
          } else if (route.name === "Feed") {
            iconName = focused ? "newspaper" : "newspaper-outline";
          } else if (route.name === "Library") {
            iconName = focused ? "library" : "library-outline";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Feed" component={FeedScreen} />
      <Tab.Screen name="Library" component={LibraryScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);

  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        // ĐÃ SỬA: DÙNG "accessToken" (khớp với Login & Upload)
        const token = await AsyncStorage.getItem("token");
        setIsLoggedIn(!!token);
      } catch (error) {
        console.error("Lỗi kiểm tra token:", error);
        setIsLoggedIn(false);
      }
    };

    checkLoginStatus();
  }, []);

  if (isLoggedIn === null) {
    return (
      <SafeAreaProvider>
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "#121212",
          }}
        >
          <ActivityIndicator size="large" color="#8B5CF6" />
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#121212" }}>
        <NavigationContainer>
          <StatusBar style="light" />
          <Stack.Navigator
            initialRouteName={isLoggedIn ? "MainTabs" : "Welcome"}
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: "#121212" },
            }}
          >
            {/* Auth Stack */}
            <Stack.Screen name="Welcome" component={WelcomeScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Signup" component={SignupScreen} />

            {/* Main App */}
            <Stack.Screen name="MainTabs" component={MainTabs} />
            <Stack.Screen
              name="Player"
              component={PlayerScreen}
              options={{
                presentation: "modal",
                animation: "slide_from_bottom",
              }}
            />
            <Stack.Screen
              name="UploadTrackScreen"
              component={UploadTrackScreen}
            />

            {/* Premium */}
            <Stack.Screen
              name="PremiumWelcome"
              component={PremiumWelcomeScreen}
            />
            <Stack.Screen
              name="PremiumSubscription"
              component={PremiumSubscriptionScreen}
            />
            <Stack.Screen name="Artist" component={ArtistScreen} />
              <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
