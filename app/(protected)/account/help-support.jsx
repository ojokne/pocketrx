import React, { useState } from "react";
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Platform,
  Linking
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";

export default function HelpSupport() {
  const router = useRouter();
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [supportMessage, setSupportMessage] = useState("");
  const [contactOption, setContactOption] = useState("email");
  
  const toggleFaq = (index) => {
    if (expandedFaq === index) {
      setExpandedFaq(null);
    } else {
      setExpandedFaq(index);
    }
  };

  const handleSubmitSupport = () => {
    // In a real app, you would send this to your API
    alert("Support request submitted successfully. We will get back to you soon.");
    setSupportMessage("");
  };
  
  const faqs = [
    {
      question: "How do I create a new prescription?",
      answer: "To create a new prescription, navigate to the Prescriptions tab and click on the 'New Prescription' button. Fill in the required patient details and medication information, then click 'Generate Prescription'."
    },
    {
      question: "Can I edit my profile information?",
      answer: "Yes. Go to Profile tab, and click on 'Edit Profile' button below your name. From there you can update your personal and professional information."
    },
    {
      question: "How do I access medical references?",
      answer: "Navigate to the References tab where you can find drug information, dosing guidelines, and medical abbreviations."
    },
    {
      question: "Is my patient data secure?",
      answer: "Yes. PocketRx uses end-to-end encryption to secure all patient data. We comply with healthcare privacy regulations and implement industry-standard security measures to protect your information."
    },
    {
      question: "How do I reset my password?",
      answer: "Go to Profile > Account > Change Password. You'll need to enter your current password and then set a new one."
    }
  ];
  
  const handleContactMethod = (method) => {
    switch(method) {
      case 'phone':
        Linking.openURL('tel:+1800123456');
        break;
      case 'email':
        Linking.openURL('mailto:support@pocketrx.com');
        break;
      case 'chat':
        // In a real app, this would open a chat interface
        alert("Live chat support would open here");
        break;
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
        <StatusBar style="light"/>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* Header Banner */}
        <LinearGradient
          colors={["hsl(200, 70%, 40%)", "hsl(200, 70%, 30%)"]}
          className="px-5 pt-12 pb-6 shadow-md"
        >
          <View className="flex-row items-center">
            <TouchableOpacity
              className="bg-white/20 p-3 rounded-full"
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={24} color="white" />
            </TouchableOpacity>
            <View className="mx-4">
              <Text className="text-white font-bold text-lg">Help & Support</Text>
              <Text className="text-white/80 mt-1">
                Get assistance with using PocketRx
              </Text>
            </View>
          </View>
        </LinearGradient>

        <View className="px-5 py-6">
          {/* Contact Options */}
          <View className="bg-white rounded-2xl shadow-sm p-5 border border-muted mb-6">
            <View className="flex-row items-center mb-4">
              <View className="bg-primary/10 p-2 rounded-md">
                <Ionicons name="call" size={20} color="hsl(200, 70%, 40%)" />
              </View>
              <Text className="ml-3 text-foreground font-bold text-base">Contact Us</Text>
            </View>
            
            <View className="flex-row justify-between mb-5">
              <TouchableOpacity 
                className={`flex-1 p-4 rounded-xl mr-2 ${contactOption === 'phone' ? 'bg-primary' : 'bg-muted'}`}
                onPress={() => {
                  setContactOption('phone');
                  handleContactMethod('phone');
                }}
              >
                <View className="items-center">
                  <Ionicons 
                    name="call-outline" 
                    size={24} 
                    color={contactOption === 'phone' ? "white" : "hsl(200, 70%, 40%)"}
                  />
                  <Text 
                    className={`mt-2 font-medium ${contactOption === 'phone' ? 'text-white' : 'text-foreground'}`}
                  >
                    Call
                  </Text>
                </View>
              </TouchableOpacity>
              
              <TouchableOpacity 
                className={`flex-1 p-4 rounded-xl mx-1 ${contactOption === 'email' ? 'bg-primary' : 'bg-muted'}`}
                onPress={() => {
                  setContactOption('email');
                  handleContactMethod('email');
                }}
              >
                <View className="items-center">
                  <Ionicons 
                    name="mail-outline" 
                    size={24} 
                    color={contactOption === 'email' ? "white" : "hsl(200, 70%, 40%)"}
                  />
                  <Text 
                    className={`mt-2 font-medium ${contactOption === 'email' ? 'text-white' : 'text-foreground'}`}
                  >
                    Email
                  </Text>
                </View>
              </TouchableOpacity>
              
              <TouchableOpacity 
                className={`flex-1 p-4 rounded-xl ml-2 ${contactOption === 'chat' ? 'bg-primary' : 'bg-muted'}`}
                onPress={() => {
                  setContactOption('chat');
                  handleContactMethod('chat');
                }}
              >
                <View className="items-center">
                  <Ionicons 
                    name="chatbubble-outline" 
                    size={24} 
                    color={contactOption === 'chat' ? "white" : "hsl(200, 70%, 40%)"}
                  />
                  <Text 
                    className={`mt-2 font-medium ${contactOption === 'chat' ? 'text-white' : 'text-foreground'}`}
                  >
                    Chat
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
            
            <View className="bg-muted/30 p-4 rounded-xl mb-1">
              <View className="flex-row items-center mb-2">
                <Ionicons name="time-outline" size={18} color="hsl(200, 70%, 40%)" />
                <Text className="text-foreground font-medium ml-2">Support Hours</Text>
              </View>
              <Text className="text-muted-foreground ml-6">
                Monday - Friday: 8:00 AM - 8:00 PM{"\n"}
                Saturday: 9:00 AM - 5:00 PM{"\n"}
                Sunday: Closed
              </Text>
            </View>
          </View>

          {/* Send Support Message */}
          <View className="bg-white rounded-2xl shadow-sm p-5 border border-muted mb-6">
            <View className="flex-row items-center mb-4">
              <View className="bg-secondary/10 p-2 rounded-md">
                <Ionicons name="chatbox" size={20} color="hsl(150, 50%, 40%)" />
              </View>
              <Text className="ml-3 text-foreground font-bold text-base">Get Support</Text>
            </View>
            
            <Text className="text-muted-foreground mb-3">
              Describe your issue and our support team will get back to you as soon as possible.
            </Text>
            
            <View className="bg-muted rounded-xl overflow-hidden border border-muted mb-4">
              <TextInput
                className="p-4 text-foreground"
                placeholder="Describe your issue here..."
                multiline={true}
                numberOfLines={6}
                textAlignVertical="top"
                value={supportMessage}
                onChangeText={setSupportMessage}
              />
            </View>

            <TouchableOpacity
              className="bg-primary py-4 rounded-xl"
              onPress={handleSubmitSupport}
              disabled={!supportMessage.trim()}
            >
              <View className="flex-row justify-center items-center">
                <Text className="text-white font-semibold mr-2">Submit Request</Text>
                <Ionicons name="paper-plane" size={18} color="white" />
              </View>
            </TouchableOpacity>
          </View>

          {/* FAQ Section */}
          <View className="bg-white rounded-2xl shadow-sm p-5 border border-muted mb-6">
            <View className="flex-row items-center justify-between mb-4">
              <View className="flex-row items-center">
                <View className="bg-accent/10 p-2 rounded-md">
                  <Ionicons name="help-circle" size={20} color="hsl(180, 70%, 45%)" />
                </View>
                <Text className="ml-3 text-foreground font-bold text-base">Frequently Asked Questions</Text>
              </View>
            </View>

            {faqs.map((faq, index) => (
              <TouchableOpacity 
                key={index} 
                className={`border-b border-muted ${index === faqs.length - 1 ? 'border-b-0' : ''}`}
                onPress={() => toggleFaq(index)}
              >
                <View className="py-4">
                  <View className="flex-row justify-between items-center">
                    <Text className="text-foreground font-medium flex-1 pr-4">{faq.question}</Text>
                    <Ionicons 
                      name={expandedFaq === index ? "chevron-up" : "chevron-down"} 
                      size={20} 
                      color="#64748B" 
                    />
                  </View>
                  
                  {expandedFaq === index && (
                    <View className="mt-3 bg-muted/30 p-4 rounded-xl">
                      <Text className="text-muted-foreground">{faq.answer}</Text>
                    </View>
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Help Resources */}
          <View className="bg-white rounded-2xl shadow-sm p-5 border border-muted mb-6">
            <View className="flex-row items-center mb-4">
              <View className="bg-primary/10 p-2 rounded-md">
                <Ionicons name="book" size={20} color="hsl(200, 70%, 40%)" />
              </View>
              <Text className="ml-3 text-foreground font-bold text-base">Resources</Text>
            </View>
            
            <TouchableOpacity className="flex-row items-center justify-between py-3.5 border-b border-muted">
              <View className="flex-row items-center">
                <View className="bg-primary/5 p-2 rounded-full">
                  <Ionicons name="document-text-outline" size={20} color="hsl(200, 70%, 40%)" />
                </View>
                <Text className="text-foreground ml-3">User Guide</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#64748B" />
            </TouchableOpacity>
            
            <TouchableOpacity className="flex-row items-center justify-between py-3.5 border-b border-muted">
              <View className="flex-row items-center">
                <View className="bg-primary/5 p-2 rounded-full">
                  <Ionicons name="play-circle-outline" size={20} color="hsl(200, 70%, 40%)" />
                </View>
                <Text className="text-foreground ml-3">Video Tutorials</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#64748B" />
            </TouchableOpacity>
            
            <TouchableOpacity className="flex-row items-center justify-between py-3.5">
              <View className="flex-row items-center">
                <View className="bg-primary/5 p-2 rounded-full">
                  <Ionicons name="globe-outline" size={20} color="hsl(200, 70%, 40%)" />
                </View>
                <Text className="text-foreground ml-3">Visit Website</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#64748B" />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}