import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { FontAwesome5, MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import Colors from '../../constants/colors';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function DashboardScreen() {
  const router = useRouter();
  const [name, setName] = useState('');

  useEffect(() => {
    const getData = async () => {
      try {
        const value = await AsyncStorage.getItem('name');
        if (value !== null) {
          setName(value.split(' ')[1] || value.split(' ')[0]);
        }
      } catch (e) {
        console.log(e);
      }
    };

    getData();
    return () => {
      setName('');
    };
  }, []);

  return (
    <View style={styles.wrapper}>
      <View style={styles.customHeader}>
        <View style={styles.headerContent}>
          <View style={styles.headerTop}>
            <Text style={styles.appName}>PocketRx</Text>
            <TouchableOpacity onPress={() => router.push('/profile')}>
              <FontAwesome5 name="user-circle" size={24} color="#fff" />
            </TouchableOpacity>
          </View>

          <View style={styles.userInfo}>
            <Text style={styles.welcome}> Hello {name.split(' ')[0]}</Text>
            {/* <Text style={styles.username}>{name.split(' ')[0]}</Text> */}
          </View>
        </View>
      </View>

      <View style={styles.container}>
        <View style={styles.actionsContainer}>
          <TouchableOpacity style={styles.actionButton} onPress={() => router.push('/drug-search')}>
            <FontAwesome5 name="search" size={24} color={Colors.primary} />
            <Text style={styles.actionText}>Search Drugs</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => router.push('/prescription')}>
            <MaterialCommunityIcons name="prescription" size={26} color={Colors.primary} />
            <Text style={styles.actionText}>Generate Prescription</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton} onPress={() => router.push('/chat')}>
            <MaterialIcons name="chat" size={26} color={Colors.primary} />
            <Text style={styles.actionText}>Chat</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.tip}>💡 Tip: Tap a button to quickly start your task.</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: Colors.primaryLight,
  },
  customHeader: {
    backgroundColor: Colors.primary,
    paddingTop: 50,
    paddingBottom: 25,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerContent: {
    paddingHorizontal: 20,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  appName: {
    fontSize: 24,
    fontWeight: '600',
    color: Colors.white,
  },
  userInfo: {
    marginTop: 10,
  },
  welcome: {
    fontSize: 16,
    color: '#e0e0e0',
  },
  username: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.white,
  },

  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  actionsContainer: {
    flexDirection: 'column',
    gap: 20,
  },
  actionButton: {
    backgroundColor: Colors.white,
    padding: 18,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 5,
  },
  actionText: {
    marginLeft: 15,
    fontSize: 18,
    fontWeight: '500',
    color: Colors.textSecondary,
  },
  footer: {
    marginTop: 'auto',
    alignItems: 'center',
    marginBottom: 20,
  },
  tip: {
    fontSize: 14,
    color: Colors.textMuted,
  },
});
