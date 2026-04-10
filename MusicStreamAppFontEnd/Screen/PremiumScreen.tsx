import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  ImageBackground,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../App";

type PremiumSubscriptionScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "PremiumSubscription"
>;

type Props = {
  navigation: PremiumSubscriptionScreenNavigationProp;
};

export default function PremiumSubscriptionScreen({ navigation }: Props) {
  const features = [
    "Ad-free listening",
    "Download to listen offline",
    "Access full catalog Premium",
    "High sound quality",
    "Cancel anytime",
  ];

  return (
    <ImageBackground
      source={require("../assets/all_images/Subscription_Plans/Image_116.png")}
      style={styles.backgroundImage}
    >
      <SafeAreaView style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <Text style={styles.title}>Unlimited</Text>
            <Text style={styles.title}>music selections</Text>
          </View>

          <View style={styles.priceCard}>
            <View style={styles.priceHeader}>
              <Text style={styles.planName}>Premium</Text>
              <View style={styles.dots}>
                <View style={styles.dot} />
                <View style={styles.dot} />
                <View style={styles.dot} />
              </View>
            </View>

            <View style={styles.priceInfo}>
              <Text style={styles.trial}>Free for 1 month</Text>
              <Text style={styles.price}>$12.99/month</Text>
            </View>

            <View style={styles.features}>
              {features.map((feature, index) => (
                <View key={index} style={styles.featureItem}>
                  <Ionicons name="checkmark-circle" size={20} color="#8B5CF6" />
                  <Text style={styles.featureText}>{feature}</Text>
                </View>
              ))}
            </View>
          </View>

          <TouchableOpacity
            style={styles.subscribeButton}
            onPress={() => {
              navigation.navigate("PremiumWelcome");
            }}
          >
            <Text style={styles.subscribeButtonText}>Subscribe now</Text>
          </TouchableOpacity>

          <View style={styles.dots}>
            <View style={styles.dot} />
            <View style={[styles.dot, styles.activeDot]} />
            <View style={styles.dot} />
          </View>

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.navigate("MainTabs")}
          >
            <Text style={styles.backButtonText}>Back home</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "transparent",
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 32,
  },
  title: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#fff",
  },
  priceCard: {
    backgroundColor: "#1E1E1E",
    marginHorizontal: 24,
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
  },
  priceHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  planName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
  },
  priceInfo: {
    marginBottom: 24,
  },
  trial: {
    fontSize: 16,
    color: "#8B5CF6",
    marginBottom: 4,
  },
  price: {
    fontSize: 20,
    fontWeight: "600",
    color: "#fff",
  },
  features: {
    gap: 16,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  featureText: {
    fontSize: 16,
    color: "#ccc",
  },
  subscribeButton: {
    backgroundColor: "#8B5CF6",
    marginHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 24,
  },
  subscribeButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    marginBottom: 24,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#666",
  },
  activeDot: {
    backgroundColor: "#8B5CF6",
  },
  backButton: {
    alignItems: "center",
    paddingVertical: 16,
    marginBottom: 40,
  },
  backButtonText: {
    color: "#8B5CF6",
    fontSize: 16,
    fontWeight: "600",
  },
  backgroundImage: {
    flex: 1,
    resizeMode: "cover",
    justifyContent: "center",
  },
});
