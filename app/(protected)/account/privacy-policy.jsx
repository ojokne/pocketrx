import React from "react";
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";

export default function PrivacyPolicy() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-background">
      <StatusBar style="light" />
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
              <Text className="text-white font-bold text-lg">
                Privacy Policy
              </Text>
              <Text className="text-white/80 mt-1">
                Last updated: February 1, 2025
              </Text>
            </View>
          </View>
        </LinearGradient>

        <View className="px-5 py-6">
          {/* Introduction */}
          <View className="bg-white rounded-2xl shadow-sm p-5 border border-muted mb-6">
            <View className="flex-row items-center mb-4">
              <View className="bg-primary/10 p-2 rounded-md">
                <Ionicons
                  name="shield-checkmark"
                  size={20}
                  color="hsl(200, 70%, 40%)"
                />
              </View>
              <Text className="ml-3 text-foreground font-bold text-base">
                Introduction
              </Text>
            </View>

            <Text className="text-muted-foreground mb-2">
              PocketRx ("we," "our," or "us") is committed to protecting your
              privacy. This Privacy Policy explains how your personal
              information is collected, used, and disclosed by PocketRx.
            </Text>

            <Text className="text-muted-foreground">
              This Privacy Policy applies to our website, mobile application,
              and related services (collectively, our "Service"), and your
              consent to the collection, use, and disclosure of your information
              as described in this Privacy Policy.
            </Text>
          </View>

          {/* Information We Collect */}
          <View className="bg-white rounded-2xl shadow-sm p-5 border border-muted mb-6">
            <View className="flex-row items-center mb-4">
              <View className="bg-primary/10 p-2 rounded-md">
                <Ionicons
                  name="document-text"
                  size={20}
                  color="hsl(200, 70%, 40%)"
                />
              </View>
              <Text className="ml-3 text-foreground font-bold text-base">
                Information We Collect
              </Text>
            </View>

            <View className="mb-3">
              <Text className="text-foreground font-medium mb-1">
                Personal Information
              </Text>
              <Text className="text-muted-foreground">
                When you register for an account, we may collect your name,
                email address, phone number, professional license information,
                and other information you provide to us.
              </Text>
            </View>

            <View className="mb-3">
              <Text className="text-foreground font-medium mb-1">
                Patient Information
              </Text>
              <Text className="text-muted-foreground">
                When using our prescription services, you may provide patient
                information including age, gender, weight, medical conditions,
                allergies, and medication details. This information is subject
                to health information privacy laws.
              </Text>
            </View>

            <View>
              <Text className="text-foreground font-medium mb-1">
                Usage Data
              </Text>
              <Text className="text-muted-foreground">
                We collect information about how you use the app, including
                actions taken, features used, time spent, and other usage
                patterns. This helps us improve our service and user experience.
              </Text>
            </View>
          </View>

          {/* How We Use Your Information */}
          <View className="bg-white rounded-2xl shadow-sm p-5 border border-muted mb-6">
            <View className="flex-row items-center mb-4">
              <View className="bg-primary/10 p-2 rounded-md">
                <Ionicons name="apps" size={20} color="hsl(200, 70%, 40%)" />
              </View>
              <Text className="ml-3 text-foreground font-bold text-base">
                How We Use Your Information
              </Text>
            </View>

            <View className="mb-3">
              <Text className="text-foreground font-medium mb-1">
                Providing Our Services
              </Text>
              <Text className="text-muted-foreground">
                We use the information we collect to provide, maintain, and
                improve our services, including processing prescriptions,
                providing drug information, and facilitating healthcare
                professional workflows.
              </Text>
            </View>

            <View className="mb-3">
              <Text className="text-foreground font-medium mb-1">
                Communication
              </Text>
              <Text className="text-muted-foreground">
                We may use your email address or phone number to send you
                service-related notices, updates, and promotional messages. You
                can opt out of promotional communications.
              </Text>
            </View>

            <View>
              <Text className="text-foreground font-medium mb-1">
                Research and Analytics
              </Text>
              <Text className="text-muted-foreground">
                We may use aggregated, anonymized data for research, analytics,
                and to improve healthcare delivery. This information does not
                identify specific individuals or patients.
              </Text>
            </View>
          </View>

          {/* Data Security */}
          <View className="bg-white rounded-2xl shadow-sm p-5 border border-muted mb-6">
            <View className="flex-row items-center mb-4">
              <View className="bg-primary/10 p-2 rounded-md">
                <Ionicons
                  name="lock-closed"
                  size={20}
                  color="hsl(200, 70%, 40%)"
                />
              </View>
              <Text className="ml-3 text-foreground font-bold text-base">
                Data Security
              </Text>
            </View>

            <Text className="text-muted-foreground mb-3">
              We implement appropriate technical and organizational measures to
              protect the information we collect and maintain. However, no
              security system is impenetrable, and we cannot guarantee the
              absolute security of your personal information.
            </Text>

            <View className="bg-muted/30 p-4 rounded-xl">
              <View className="flex-row items-center mb-2">
                <Ionicons
                  name="information-circle"
                  size={18}
                  color="hsl(200, 70%, 40%)"
                />
                <Text className="ml-2 text-foreground font-medium">
                  Security Measures
                </Text>
              </View>
              <Text className="text-muted-foreground ml-6">
                • End-to-end encryption for sensitive data{"\n"}• Regular
                security audits and vulnerability testing{"\n"}• Access controls
                and authentication requirements{"\n"}• Compliance with
                healthcare security standards
              </Text>
            </View>
          </View>

          {/* Data Sharing */}
          <View className="bg-white rounded-2xl shadow-sm p-5 border border-muted mb-6">
            <View className="flex-row items-center mb-4">
              <View className="bg-primary/10 p-2 rounded-md">
                <Ionicons name="share" size={20} color="hsl(200, 70%, 40%)" />
              </View>
              <Text className="ml-3 text-foreground font-bold text-base">
                Information Sharing
              </Text>
            </View>

            <View className="mb-3">
              <Text className="text-foreground font-medium mb-1">
                With Your Consent
              </Text>
              <Text className="text-muted-foreground">
                We share information with third parties when you explicitly
                consent to such sharing, such as when you choose to share
                prescription information with patients or colleagues.
              </Text>
            </View>

            <View className="mb-3">
              <Text className="text-foreground font-medium mb-1">
                Service Providers
              </Text>
              <Text className="text-muted-foreground">
                We may share information with third-party vendors and service
                providers who perform services on our behalf, such as cloud
                hosting, data analytics, and customer support. These providers
                are bound by confidentiality obligations.
              </Text>
            </View>

            <View>
              <Text className="text-foreground font-medium mb-1">
                Legal Requirements
              </Text>
              <Text className="text-muted-foreground">
                We may disclose information if required to do so by law or in
                response to valid requests by public authorities (e.g., a court
                or government agency) or to protect our rights, privacy, safety,
                or property.
              </Text>
            </View>
          </View>

          {/* Your Rights */}
          <View className="bg-white rounded-2xl shadow-sm p-5 border border-muted mb-6">
            <View className="flex-row items-center mb-4">
              <View className="bg-primary/10 p-2 rounded-md">
                <Ionicons name="person" size={20} color="hsl(200, 70%, 40%)" />
              </View>
              <Text className="ml-3 text-foreground font-bold text-base">
                Your Rights and Choices
              </Text>
            </View>

            <View className="mb-3">
              <Text className="text-foreground font-medium mb-1">
                Account Information
              </Text>
              <Text className="text-muted-foreground">
                You can update, correct, or delete your account information at
                any time through your account settings or by contacting us
                directly.
              </Text>
            </View>

            <View className="mb-3">
              <Text className="text-foreground font-medium mb-1">
                Patient Data
              </Text>
              <Text className="text-muted-foreground">
                As a healthcare professional, you are responsible for obtaining
                appropriate consent before entering patient information into our
                system and for maintaining the confidentiality of such
                information.
              </Text>
            </View>

            <View>
              <Text className="text-foreground font-medium mb-1">Opt-Out</Text>
              <Text className="text-muted-foreground">
                You can opt out of marketing communications by following the
                unsubscribe instructions included in our emails or by contacting
                us directly.
              </Text>
            </View>
          </View>

          {/* Healthcare Compliance */}
          <View className="bg-white rounded-2xl shadow-sm p-5 border border-muted mb-6">
            <View className="flex-row items-center mb-4">
              <View className="bg-secondary/10 p-2 rounded-md">
                <Ionicons name="medical" size={20} color="hsl(150, 50%, 40%)" />
              </View>
              <Text className="ml-3 text-foreground font-bold text-base">
                Healthcare Compliance
              </Text>
            </View>

            <Text className="text-muted-foreground mb-3">
              PocketRx is designed to comply with applicable healthcare privacy
              and security regulations in the jurisdictions where we operate. We
              implement appropriate safeguards for protected health information.
            </Text>

            <Text className="text-muted-foreground">
              Users of our application are responsible for ensuring their own
              compliance with applicable healthcare regulations and professional
              standards when using our service.
            </Text>
          </View>

          {/* Children's Privacy */}
          <View className="bg-white rounded-2xl shadow-sm p-5 border border-muted mb-6">
            <View className="flex-row items-center mb-4">
              <View className="bg-accent/10 p-2 rounded-md">
                <Ionicons name="people" size={20} color="hsl(180, 70%, 45%)" />
              </View>
              <Text className="ml-3 text-foreground font-bold text-base">
                Children's Privacy
              </Text>
            </View>

            <Text className="text-muted-foreground">
              Our Service is not directed to individuals under the age of 18. We
              do not knowingly collect personal information from children. If we
              become aware that we have collected personal information from a
              child without parental consent, we will take steps to delete that
              information.
            </Text>
          </View>

          {/* Policy Updates */}
          <View className="bg-white rounded-2xl shadow-sm p-5 border border-muted mb-6">
            <View className="flex-row items-center mb-4">
              <View className="bg-primary/10 p-2 rounded-md">
                <Ionicons name="refresh" size={20} color="hsl(200, 70%, 40%)" />
              </View>
              <Text className="ml-3 text-foreground font-bold text-base">
                Changes to This Policy
              </Text>
            </View>

            <Text className="text-muted-foreground mb-3">
              We may update our Privacy Policy from time to time. We will notify
              you of any changes by posting the new Privacy Policy on this page
              and updating the "Last Updated" date.
            </Text>

            <Text className="text-muted-foreground">
              You are advised to review this Privacy Policy periodically for any
              changes. Changes to this Privacy Policy are effective when they
              are posted on this page.
            </Text>
          </View>

          {/* Contact Us */}
          <View className="bg-white rounded-2xl shadow-sm p-5 border border-muted">
            <View className="flex-row items-center mb-4">
              <View className="bg-primary/10 p-2 rounded-md">
                <Ionicons name="mail" size={20} color="hsl(200, 70%, 40%)" />
              </View>
              <Text className="ml-3 text-foreground font-bold text-base">
                Contact Us
              </Text>
            </View>

            <Text className="text-muted-foreground mb-3">
              If you have any questions about this Privacy Policy, please
              contact us at:
            </Text>

            <View className="bg-muted/30 p-4 rounded-xl">
              <Text className="text-foreground font-medium">
                PocketRx, Inc.
              </Text>
              <Text className="text-muted-foreground mt-1">
                Email: privacy@pocketrx.com{"\n"}
                Address: 123 Health Street, Suite 400{"\n"}
                Kampala, Uganda{"\n"}
                Phone: +256 712 345 678
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
