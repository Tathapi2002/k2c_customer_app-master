import { Ionicons, MaterialIcons, Feather } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { useState, useRef } from "react";
import { Image, Pressable, ScrollView, Text, View, TextInput } from "react-native";

export default function KitchenPage() {
  const { id } = useLocalSearchParams();
  const [deliveryType, setDeliveryType] = useState("delivery");
  const [activeTab, setActiveTab] = useState("Popular");
  
  const scrollRef = useRef<ScrollView>(null);
  const riceSectionPos = useRef(0);

  // Exact images for the Popular Horizontal Slider
  const popularSlider = [
    { id: 1, name: "Beef Tehari", price: "160", image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=500" },
    { id: 2, name: "Morog Polao", price: "220", image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=500" },
    { id: 3, name: "Beef Chaap", price: "210", image: "https://images.unsplash.com/photo-1603360946369-dc9bb2258143?q=80&w=500" },
  ];

  // Full Data for Rice Section with matching images
  const riceItems = [
    { 
      name: "Beef Tehari", 
      price: "160", 
      desc: "Tender chunks of beef, rice & a blend of aromatic spices", 
      isPopular: true,
      image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=400" 
    },
    { 
      name: "Beef Chaap Polao", 
      price: "210", 
      desc: "Filling meal of tender beef simmered in a flavorful blend of spices, pulses & rice", 
      isPopular: false,
      image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?q=80&w=400" 
    },
    { 
      name: "Morog Polao", 
      price: "220", 
      desc: "Tender chicken mixed with flavorful deshi masalas & aromatic rice", 
      isPopular: true,
      image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=400" 
    },
    { 
      name: "Beef Chaap Khichuri", 
      price: "210", 
      desc: "Flavorful bengali dish combining tender beef chaap with fragrant khichuri, creating a satisfying & aromatic meal", 
      isPopular: false,
      image: "https://images.unsplash.com/photo-1603360946369-dc9bb2258143?q=80&w=400" 
    },
    { 
      name: "Chicken Khichuri", 
      price: "220", 
      desc: "Every bengali's favourite comfort food cooked with chicken, rice & mixed lentils", 
      isPopular: false,
      image: "https://images.unsplash.com/photo-1512058560366-cd2427ff0633?q=80&w=400" 
    },
  ];

  const scrollToRice = () => {
    setActiveTab("Rice");
    scrollRef.current?.scrollTo({ y: riceSectionPos.current, animated: true });
  };

  return (
    <View className="flex-1 bg-white">
      <ScrollView ref={scrollRef} className="flex-1" showsVerticalScrollIndicator={false} stickyHeaderIndices={[3]}>
        
        {/* --- Header (Image 1) --- */}
        <View className="relative">
          <Image source={{ uri: "https://images.unsplash.com/photo-1504674900247-0877df9cc836" }} className="w-full h-44" />
          <View className="absolute top-10 left-4 right-4 flex-row justify-between">
            <Pressable className="bg-white rounded-full p-2 shadow-sm"><Ionicons name="arrow-back" size={24} /></Pressable>
            <View className="flex-row space-x-2">
               <View className="bg-white rounded-full p-2 shadow-sm"><Ionicons name="information-circle-outline" size={24} /></View>
               <View className="bg-white rounded-full p-2 shadow-sm"><Ionicons name="heart-outline" size={24} /></View>
               <View className="bg-white rounded-full p-2 shadow-sm"><Ionicons name="share-social-outline" size={24} /></View>
            </View>
          </View>
          <View className="absolute -bottom-10 left-0 right-0 items-center">
            <Image source={{ uri: "https://static.vecteezy.com/system/resources/previews/005/524/368/non_2x/restaurant-logo-food-logo-vector.jpg" }} className="w-20 h-20 rounded-xl border-4 border-white shadow-md" />
          </View>
        </View>

        <View className="items-center mt-12 px-4">
          <Text className="text-xl font-bold text-gray-900">Nanna Biryani House - Rampura</Text>
          <View className="flex-row items-center mt-1">
            <Text className="text-orange-500 font-bold text-sm">★ 3.6</Text>
            <Text className="text-gray-400 ml-1 underline text-[11px]">(5000+ ratings)</Text>
          </View>
        </View>

        {/* --- Delivery Box --- */}
        <View className="mx-4 mt-5 p-2 bg-white border border-gray-100 rounded-2xl flex-row items-center">
          <View className="flex-row bg-gray-100 rounded-full p-1">
            <Pressable onPress={() => setDeliveryType('delivery')} className={`p-2 rounded-full ${deliveryType === 'delivery' ? 'bg-white shadow-sm' : ''}`}>
               <MaterialIcons name="directions-bike" size={20} color={deliveryType === 'delivery' ? "black" : "gray"} />
            </Pressable>
            <Pressable onPress={() => setDeliveryType('walk')} className={`p-2 rounded-full ${deliveryType === 'walk' ? 'bg-white shadow-sm' : ''}`}>
               <MaterialIcons name="directions-run" size={20} color={deliveryType === 'walk' ? "black" : "gray"} />
            </Pressable>
          </View>
          <View className="flex-1 ml-3">
            <Text className="font-bold text-gray-800 text-[13px]">Delivery 25–40 min</Text>
            <Text className="text-[10px] text-pink-600 font-medium">Free delivery for first order • Min. order Tk 50</Text>
          </View>
          <Text className="text-gray-400 text-[11px] font-semibold mr-2">Change</Text>
        </View>

        {/* --- Sticky Tabs --- */}
        <View className="bg-white">
          <View className="px-4 mt-4">
            <View className="bg-gray-100 rounded-full px-4 py-3 flex-row items-center">
              <Feather name="search" size={18} color="gray" />
              <TextInput placeholder="Search menu" className="ml-2 flex-1 text-gray-600" />
            </View>
          </View>
          <View className="flex-row px-4 mt-4 border-b border-gray-100">
            <Pressable onPress={() => {setActiveTab("Popular"); scrollRef.current?.scrollTo({y: 0, animated: true})}} className={`mr-8 pb-3 ${activeTab === 'Popular' ? 'border-b-4 border-pink-600' : ''}`}>
               <Text className={`font-bold ${activeTab === 'Popular' ? 'text-black' : 'text-gray-400'}`}>Popular</Text>
            </Pressable>
            <Pressable onPress={scrollToRice} className={`mr-8 pb-3 ${activeTab === 'Rice' ? 'border-b-4 border-pink-600' : ''}`}>
               <Text className={`font-bold ${activeTab === 'Rice' ? 'text-black' : 'text-gray-400'}`}>Rice</Text>
            </Pressable>
            <View className="pb-3"><Text className="font-bold text-gray-400">Beverage</Text></View>
          </View>
        </View>

        {/* --- Popular Slider --- */}
        <View className="mt-6 px-4">
          <View className="flex-row items-center">
            <MaterialIcons name="whatshot" size={20} color="#ff4500" />
            <Text className="text-lg font-bold ml-1">Popular</Text>
          </View>
          <Text className="text-gray-400 text-[11px] mb-4">Most ordered right now</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {popularSlider.map((item, idx) => (
              <View key={idx} className="mr-4 w-44">
                <View className="relative">
                  <Image source={{ uri: item.image }} className="w-full h-32 rounded-xl" />
                  <View className="absolute bottom-2 right-2 bg-white rounded-full p-1.5 shadow-md">
                    <Ionicons name="add" size={20} color="#e11d48" />
                  </View>
                </View>
                <Text className="font-bold mt-2 text-[13px]">{item.name}</Text>
                <Text className="text-gray-500 text-[11px]">from Tk {item.price}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* --- Rice List Section --- */}
        <View 
          onLayout={(event) => { riceSectionPos.current = event.nativeEvent.layout.y }}
          className="px-4 mt-8 pb-40"
        >
          <Text className="text-lg font-bold mb-6">Rice</Text>
          {riceItems.map((item, index) => (
            <View key={index} className="flex-row justify-between mb-8">
              <View className="flex-1 pr-4">
                <Text className="font-bold text-gray-900 text-[15px]">{item.name}</Text>
                <Text className="text-gray-800 text-[12px] font-semibold">from Tk {item.price}</Text>
                <Text className="text-gray-400 text-[11px] mt-1 leading-4" numberOfLines={3}>{item.desc}</Text>
                {item.isPopular && (
                  <View className="flex-row items-center mt-2">
                    <MaterialIcons name="whatshot" size={14} color="#ff4500" />
                    <Text className="text-[11px] font-bold text-gray-500 ml-1">Popular</Text>
                  </View>
                )}
              </View>
              <View className="relative">
                <Image source={{ uri: item.image }} className="w-24 h-24 rounded-xl bg-gray-100" />
                <View className="absolute -bottom-2 -right-1 bg-white rounded-full p-1.5 border border-gray-100 shadow-md">
                  <Ionicons name="add" size={24} color="#e11d48" />
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* --- Sticky Promo Banner --- */}
      <View className="absolute bottom-0 w-full bg-white px-4 py-4 border-t border-gray-100">
        <View className="bg-pink-50 rounded-lg p-3 flex-row items-center justify-between">
          <View className="flex-row items-center">
            <Ionicons name="alarm-outline" size={18} color="#e11d48" />
            <Text className="ml-2 text-gray-800 text-[11px] font-bold">Add Tk250 to get 25% off</Text>
          </View>
          <View className="flex-row">
             <View className="bg-[#e11d48] rounded px-1.5 py-0.5"><Text className="text-white text-[10px] font-bold">43</Text></View>
             <Text className="text-[#e11d48] font-bold mx-0.5">:</Text>
             <View className="bg-[#e11d48] rounded px-1.5 py-0.5"><Text className="text-white text-[10px] font-bold">54</Text></View>
          </View>
        </View>
      </View>
    </View>
  );
}