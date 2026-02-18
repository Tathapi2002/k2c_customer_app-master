import { Ionicons, MaterialIcons, Feather } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { useState, useRef } from "react";
import { Image, Pressable, ScrollView, Text, View, TextInput, Dimensions } from "react-native";

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function KitchenPage() {
  const { id } = useLocalSearchParams();
  const [deliveryType, setDeliveryType] = useState("delivery");
  const [activeTab, setActiveTab] = useState("Popular");
  
  const scrollRef = useRef<ScrollView>(null);
  const riceSectionPos = useRef(0);

  // Helper function to handle both Local and Network images
  const renderImageSource = (imageSource: any) => {
    if (typeof imageSource === 'string') {
      return { uri: imageSource };
    }
    return imageSource;
  };

  // --- DATA SECTIONS ---
  // Ensure these files exist in assets/images with these EXACT names
  const popularSlider = [
    { id: 1, name: "Beef Tehari", price: "160", image: require("../../../assets/images/beef_tehari.jpg") },
    { id: 2, name: "Morog Polao", price: "220", image: require("../../../assets/images/morog_polao.jpg") },
   // { id: 3, name: "Beef Chaap Polao", price: "210", image: require("../../../assets/images/beef_polao.jpg") },
    //{ id: 4, name: "Beef Chaap Khichuri", price: "210", image: require("../../../assets/images/beef_khichuri.jpg") },
    //{ id: 5, name: "Chicken Khichuri", price: "210", image: require("../../../assets/images/chicken_khichuri.jpg") },
  ];

  const riceItems = [
    { 
      name: "Beef Tehari", 
      price: "160", 
      desc: "Tender chunks of beef, rice & a blend of aromatic spices", 
      isPopular: true,
      image: require("../../../assets/images/beef_tehari.jpg") 
    },
    { 
      name: "Beef Chaap Polao", 
      price: "210", 
      desc: "Filling meal of tender beef simmered in a flavorful blend of spices, pulses & rice", 
      isPopular: false,
      image: require("../../../assets/images/beef_polao.jpg") 
    },
    { 
      name: "Beef Chaap Khichuri", 
      price: "210", 
      desc: "Flavorful Bengali dish combining tender beef chaap with fragrant khichuri.", 
      isPopular: false,
      image: require("../../../assets/images/beef_khichuri.jpg") 
    },
    { 
      name: "Chicken Khichuri", 
      price: "220", 
      desc: "Comfort food cooked with chicken, rice & mixed lentils", 
      isPopular: false,
      image: require("../../../assets/images/chicken_khichuri.jpg") 
    },
    { 
      name: "Morog Polao", 
      price: "220", 
      desc: "Tender chicken mixed with flavorful deshi masalas & aromatic rice.", 
      isPopular: true,
      image: require("../../../assets/images/morog_polao.jpg") 
    },
  ];

  const scrollToRice = () => {
    setActiveTab("Rice");
    scrollRef.current?.scrollTo({ y: riceSectionPos.current, animated: true });
  };

  return (
    <View className="flex-1 bg-white">
      <ScrollView ref={scrollRef} className="flex-1" showsVerticalScrollIndicator={false} stickyHeaderIndices={[3]}>
        
        {/* --- Header Image --- */}
        <View className="relative">
          <Image 
            // FIXED: Ensure this file is named exactly 'biryani_house.jpg' in your folder
            source={require("../../../assets/images/briyani_house.jpeg")} 
            style={{ width: SCREEN_WIDTH, height: 180 }}
            resizeMode="cover"
          />
          <View className="absolute top-10 left-4 right-4 flex-row justify-between">
            <Pressable className="bg-white rounded-full p-2 shadow-md"><Ionicons name="arrow-back" size={24} /></Pressable>
            <View className="flex-row space-x-2">
               <View className="bg-white rounded-full p-2 shadow-md"><Ionicons name="information-circle-outline" size={24} /></View>
               <View className="bg-white rounded-full p-2 shadow-md"><Ionicons name="heart-outline" size={24} /></View>
               <View className="bg-white rounded-full p-2 shadow-md"><Ionicons name="share-social-outline" size={24} /></View>
            </View>
          </View>
          <View className="absolute -bottom-10 left-0 right-0 items-center">
            <Image 
                source={{ uri: "https://static.vecteezy.com/system/resources/previews/005/524/368/non_2x/restaurant-logo-food-logo-vector.jpg" }} 
                style={{ width: 80, height: 80 }}
                className="rounded-xl border-4 border-white shadow-lg" 
            />
          </View>
        </View>

        {/* --- Title --- */}
        <View className="items-center mt-12 px-4">
          <Text className="text-xl font-bold text-gray-900 text-center">Nanna Biryani House - Rampura</Text>
          <View className="flex-row items-center mt-1">
            <Text className="text-orange-500 font-bold text-sm">★ 3.6</Text>
            <Text className="text-gray-400 ml-1 underline text-[11px]">(5000+ ratings)</Text>
          </View>
        </View>

        {/* --- Delivery Toggle --- */}
        <View className="mx-4 mt-5 p-2 bg-white border border-gray-100 rounded-2xl flex-row items-center shadow-sm">
          <View className="flex-row bg-gray-100 rounded-full p-1">
            <Pressable onPress={() => setDeliveryType('delivery')} className={`p-2 rounded-full ${deliveryType === 'delivery' ? 'bg-white shadow-sm' : ''}`}>
               <MaterialIcons name="directions-bike" size={20} color={deliveryType === 'delivery' ? "#e11d48" : "gray"} />
            </Pressable>
            <Pressable onPress={() => setDeliveryType('walk')} className={`p-2 rounded-full ${deliveryType === 'walk' ? 'bg-white shadow-sm' : ''}`}>
               <MaterialIcons name="directions-run" size={20} color={deliveryType === 'walk' ? "#e11d48" : "gray"} />
            </Pressable>
          </View>
          <View className="flex-1 ml-3">
            <Text className="font-bold text-gray-800 text-[13px]">Delivery 25–40 min</Text>
            <Text className="text-[10px] text-pink-600 font-medium">Free delivery for first order</Text>
          </View>
          <Text className="text-gray-400 text-[11px] font-semibold mr-2">Change</Text>
        </View>

        {/* --- Sticky Navigation --- */}
        <View className="bg-white pt-2 shadow-sm">
          <View className="px-4 mt-2">
            <View className="bg-gray-100 rounded-full px-4 py-1 flex-row items-center">
              <Feather name="search" size={18} color="gray" />
              <TextInput placeholder="Search menu" className="ml-2 flex-1 text-gray-600 h-10" />
            </View>
          </View>
          <View className="flex-row px-4 mt-4 border-b border-gray-100">
            <Pressable onPress={() => {setActiveTab("Popular"); scrollRef.current?.scrollTo({y: 0, animated: true})}} className={`mr-8 pb-3 ${activeTab === 'Popular' ? 'border-b-2 border-pink-600' : ''}`}>
               <Text className={`font-bold ${activeTab === 'Popular' ? 'text-black' : 'text-gray-400'}`}>Popular</Text>
            </Pressable>
            <Pressable onPress={scrollToRice} className={`mr-8 pb-3 ${activeTab === 'Rice' ? 'border-b-2 border-pink-600' : ''}`}>
               <Text className={`font-bold ${activeTab === 'Rice' ? 'text-black' : 'text-gray-400'}`}>Rice</Text>
            </Pressable>
          </View>
        </View>

        {/* --- Popular Horizontal Slider --- */}
        <View className="mt-6 px-4">
          <View className="flex-row items-center mb-1">
            <MaterialIcons name="whatshot" size={20} color="#ff4500" />
            <Text className="text-lg font-bold ml-1 text-gray-900">Popular</Text>
          </View>
          <Text className="text-gray-400 text-[11px] mb-4">Most ordered right now</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {popularSlider.map((item, idx) => (
              <View key={idx} className="mr-4 w-44">
                <View className="relative">
                  <Image 
                    source={renderImageSource(item.image)} 
                    style={{ width: 176, height: 128 }}
                    className="rounded-2xl bg-gray-100" 
                    resizeMode="cover"
                  />
                  <View className="absolute bottom-2 right-2 bg-white rounded-full p-1.5 shadow-lg border border-gray-50">
                    <Ionicons name="add" size={20} color="#e11d48" />
                  </View>
                </View>
                <Text className="font-bold mt-2 text-gray-900 text-[14px]" numberOfLines={1}>{item.name}</Text>
                <Text className="text-gray-500 text-[12px]">Tk {item.price}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* --- Rice List Section --- */}
        <View 
          onLayout={(event) => { riceSectionPos.current = event.nativeEvent.layout.y }}
          className="px-4 mt-8 pb-40"
        >
          <Text className="text-xl font-bold mb-6 text-gray-900 border-b border-gray-100 pb-2">Rice</Text>
          {riceItems.map((item, index) => (
            <View key={index} className="flex-row justify-between mb-8 items-center">
              <View className="flex-1 pr-4">
                <Text className="font-bold text-gray-900 text-[16px] mb-1">{item.name}</Text>
                <Text className="text-gray-700 text-[13px] font-medium mb-1">Tk {item.price}</Text>
                <Text className="text-gray-400 text-[12px] leading-5" numberOfLines={2}>{item.desc}</Text>
                {item.isPopular && (
                  <View className="flex-row items-center mt-2 bg-orange-50 self-start px-2 py-0.5 rounded-full">
                    <MaterialIcons name="whatshot" size={12} color="#ff4500" />
                    <Text className="text-[10px] font-bold text-orange-600 ml-1">POPULAR</Text>
                  </View>
                )}
              </View>
              <View className="relative">
                <Image 
                  source={renderImageSource(item.image)} 
                  style={{ width: 100, height: 100 }}
                  className="rounded-2xl bg-gray-100" 
                  resizeMode="cover"
                />
                <View className="absolute -bottom-2 -right-1 bg-white rounded-full p-2 border border-gray-100 shadow-lg">
                  <Ionicons name="add" size={24} color="#e11d48" />
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}