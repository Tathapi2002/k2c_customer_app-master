import { useState } from "react";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
} from "react-native";

export default function RegistrationScreen() {
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    password: "",
    nid_number: "",
    date_of_birth: "",
    gender: "",
    profile_photo: "",
    status: "Active",
  });

  const handleChange = (key: string, value: string) => {
    setForm({ ...form, [key]: value });
  };

  const handleRegister = () => {
    if (!form.full_name || !form.email || !form.password) {
      Alert.alert("Error", "Please fill at least Full Name, Email and Password!");
      return;
    }

    Alert.alert(
      "Success!",
      `Form submitted:\nName: ${form.full_name}\nEmail: ${form.email}`
    );

    console.log("Form Data Submitted:", form);

    // Optional: navigate to login
    // router.push("/login");
  };

  return (
    <LinearGradient
      colors={["#4f46e5", "#6366f1"]}
      className="flex-1 justify-end"
    >
      <View className="bg-white rounded-t-3xl">
        <ScrollView showsVerticalScrollIndicator={false} className="p-6 pb-8">
          
          {/* Header */}
          <Text className="text-2xl font-bold text-gray-900 mb-1">
            Create Account ✨
          </Text>
          <Text className="text-gray-500 mb-6">Sign up to get started</Text>

          {/* Full Name */}
          <View className="mb-4">
            <Text className="text-sm text-gray-700 mb-1">Full Name</Text>
            <TextInput
              placeholder="John Doe"
              value={form.full_name}
              onChangeText={(v) => handleChange("full_name", v)}
              placeholderTextColor="#9ca3af"
              className="bg-gray-100 h-12 rounded-lg px-4 text-base"
            />
          </View>

          {/* Email */}
          <View className="mb-4">
            <Text className="text-sm text-gray-700 mb-1">Email</Text>
            <TextInput
              placeholder="johndoe@example.com"
              value={form.email}
              onChangeText={(v) => handleChange("email", v)}
              placeholderTextColor="#9ca3af"
              keyboardType="email-address"
              autoCapitalize="none"
              className="bg-gray-100 h-12 rounded-lg px-4 text-base"
            />
          </View>

          {/* Phone */}
          <View className="mb-4">
            <Text className="text-sm text-gray-700 mb-1">Phone</Text>
            <TextInput
              placeholder="+8801712345678"
              value={form.phone}
              onChangeText={(v) => handleChange("phone", v)}
              placeholderTextColor="#9ca3af"
              keyboardType="phone-pad"
              className="bg-gray-100 h-12 rounded-lg px-4 text-base"
            />
          </View>

          {/* Password */}
          <View className="mb-4">
            <Text className="text-sm text-gray-700 mb-1">Password</Text>
            <TextInput
              placeholder="••••••••"
              value={form.password}
              onChangeText={(v) => handleChange("password", v)}
              placeholderTextColor="#9ca3af"
              secureTextEntry
              className="bg-gray-100 h-12 rounded-lg px-4 text-base"
            />
          </View>

          {/* NID Number */}
          <View className="mb-4">
            <Text className="text-sm text-gray-700 mb-1">NID Number</Text>
            <TextInput
              placeholder="1990123456789"
              value={form.nid_number}
              onChangeText={(v) => handleChange("nid_number", v)}
              placeholderTextColor="#9ca3af"
              keyboardType="numeric"
              className="bg-gray-100 h-12 rounded-lg px-4 text-base"
            />
          </View>

          {/* Date of Birth */}
          <View className="mb-4">
            <Text className="text-sm text-gray-700 mb-1">Date of Birth</Text>
            <TextInput
              placeholder="1990-05-10"
              value={form.date_of_birth}
              onChangeText={(v) => handleChange("date_of_birth", v)}
              placeholderTextColor="#9ca3af"
              className="bg-gray-100 h-12 rounded-lg px-4 text-base"
            />
          </View>

          {/* Gender */}
          <View className="mb-4">
            <Text className="text-sm text-gray-700 mb-1">Gender</Text>
            <TextInput
              placeholder="Male"
              value={form.gender}
              onChangeText={(v) => handleChange("gender", v)}
              placeholderTextColor="#9ca3af"
              className="bg-gray-100 h-12 rounded-lg px-4 text-base"
            />
          </View>

          {/* Profile Photo URL */}
          <View className="mb-4">
            <Text className="text-sm text-gray-700 mb-1">Profile Photo URL</Text>
            <TextInput
              placeholder="https://example.com/images/profile.jpg"
              value={form.profile_photo}
              onChangeText={(v) => handleChange("profile_photo", v)}
              placeholderTextColor="#9ca3af"
              className="bg-gray-100 h-12 rounded-lg px-4 text-base"
            />
          </View>

          {/* Status */}
          <View className="mb-6">
            <Text className="text-sm text-gray-700 mb-1">Status</Text>
            <TextInput
              placeholder="Active"
              value={form.status}
              onChangeText={(v) => handleChange("status", v)}
              placeholderTextColor="#9ca3af"
              className="bg-gray-100 h-12 rounded-lg px-4 text-base"
            />
          </View>

          {/* Register Button */}
          <TouchableOpacity
            onPress={handleRegister}
            className="bg-indigo-600 h-12 rounded-lg items-center justify-center mb-4"
          >
            <Text className="text-white font-semibold text-base">Register</Text>
          </TouchableOpacity>

          {/* Footer */}
          <View className="flex-row justify-center">
            <Text className="text-gray-500 text-sm">Already have an account?</Text>
            <TouchableOpacity onPress={() => router.push("/login")}>
              <Text className="text-indigo-600 text-sm font-semibold ml-1">
                Login
              </Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </View>
    </LinearGradient>
  );
}
