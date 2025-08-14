import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import Markdown from 'react-native-markdown-display';
import Colors from '../../constants/colors';

const DrugSearchScreen = () => {
  const router = useRouter();

  const [query, setQuery] = useState('');
  const [markdownResult, setMarkdownResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async () => {
    if (!query.trim()) return;

    Keyboard.dismiss();
    setIsLoading(true);
    setMarkdownResult('');
    setError('');

    try {
      const response = await fetch(
        `${process.env.EXPO_PUBLIC_API}/query?drug=${encodeURIComponent(query.trim())}`,
      );

      if (!response.ok) {
        throw new Error('Failed to fetch drug data');
      }

      const data = await response.json();
      setMarkdownResult(data.answer || 'No information available.');
    } catch (err) {
      setError('An error occurred while fetching the drug info.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.wrapper}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Ionicons
              name="arrow-back"
              size={26}
              color="#fff"
              onPress={() => router.back()}
              style={styles.backIcon}
            />
            <Text style={styles.pageTitle}>Search Drugs</Text>
            <View style={{ width: 26 }} />
          </View>
        </View>

        {/* Body */}
        <View style={styles.container}>
          <TextInput
            style={styles.input}
            placeholder="Enter drug name"
            value={query}
            onChangeText={setQuery}
            placeholderTextColor="#999"
          />

          <Pressable style={styles.searchButton} onPress={() => handleSearch()}>
            <Text style={styles.searchButtonText}>Search</Text>
          </Pressable>
          <ScrollView
            contentInsetAdjustmentBehavior="automatic"
            style={{
              height: '100%',
              paddingBottom: 100,
            }}>
            {isLoading ? (
              <ActivityIndicator size="large" color={Colors.primary} style={{ marginTop: 20 }} />
            ) : error ? (
              <Text style={styles.errorText}>{error}</Text>
            ) : (
              <Markdown style={markdownStyles}>{markdownResult}</Markdown>
            )}

            {!isLoading && !error && markdownResult ? (
              <Text style={styles.disclaimerText}>
                ⚠️ Disclaimer: This information was retrieved using AI to search the Practical
                Guidelines for Dispensing issued by the Uganda Ministry of Health. It may not be
                fully accurate—please verify with official sources.
              </Text>
            ) : null}
          </ScrollView>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default DrugSearchScreen;

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: Colors.primaryLight,
  },
  header: {
    backgroundColor: Colors.primary,
    paddingTop: 50,
    paddingBottom: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  pageTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  backIcon: {
    padding: 4,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  input: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 12,
  },
  searchButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  searchButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  resultContainer: {
    flex: 1,
  },
  errorText: {
    color: 'red',
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
  },
  disclaimerText: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
    marginTop: 10,
    textAlign: 'center',
    paddingHorizontal: 10,
  },
});

const markdownStyles = {
  heading3: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 10,
  },
  paragraph: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
  },
  strong: {
    fontWeight: 'bold',
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
};

// import { Ionicons } from '@expo/vector-icons';
// import { useRouter } from 'expo-router';
// import { useState } from 'react';
// import {
//   ActivityIndicator,
//   Keyboard,
//   Pressable,
//   ScrollView,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableWithoutFeedback,
//   View,
// } from 'react-native';
// import Markdown from 'react-native-markdown-display';
// import Colors from '../../constants/colors';
// import { FlashList } from '@shopify/flash-list';

// const DrugSearchScreen = () => {
//   const router = useRouter();

//   const [query, setQuery] = useState('');
//   const [markdownResult, setMarkdownResult] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [sections, setSections] = useState([]);

//   const parseMarkdownSections = (markdown) => {
//     const lines = markdown.split('\n');
//     const sections = [];

//     let currentTitle = '';
//     let currentContent = [];

//     lines.forEach((line) => {
//       const boldMatch = line.match(/^\*\*(.+?)\*\*/); // Matches **Title**

//       if (boldMatch) {
//         if (currentTitle) {
//           sections.push({
//             title: currentTitle,
//             content: currentContent.join('\n').trim(),
//           });
//         }
//         currentTitle = boldMatch[1];
//         currentContent = [];
//       } else {
//         currentContent.push(line);
//       }
//     });

//     // Push the last section
//     if (currentTitle) {
//       sections.push({
//         title: currentTitle,
//         content: currentContent.join('\n').trim(),
//       });
//     }

//     return sections;
//   };

//   const handleSearch = async () => {
//     if (!query.trim()) return;

//     Keyboard.dismiss();
//     setIsLoading(true);
//     setSections([]);
//     setError('');

//     try {
//       const response = await fetch(
//         `http://192.168.59.150:3000/query?drug=${encodeURIComponent(query.trim())}`,
//       );

//       if (!response.ok) {
//         throw new Error('Failed to fetch drug data');
//       }

//       const data = await response.json();

//       const parsedSections = parseMarkdownSections(data.answer || '');
//       setSections(parsedSections);
//     } catch (err) {
//       setError('An error occurred while fetching the drug info.');
//       console.error(err);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
//       <View style={styles.wrapper}>
//         {/* Header */}
//         <View style={styles.header}>
//           <View style={styles.headerContent}>
//             <Ionicons
//               name="arrow-back"
//               size={26}
//               color="#fff"
//               onPress={() => router.back()}
//               style={styles.backIcon}
//             />
//             <Text style={styles.pageTitle}>Search Drugs</Text>
//             <View style={{ width: 26 }} />
//           </View>
//         </View>

//         {/* Body */}
//         <View style={styles.container}>
//           <TextInput
//             style={styles.input}
//             placeholder="Enter drug name"
//             value={query}
//             onChangeText={setQuery}
//             placeholderTextColor="#999"
//           />

//           <Pressable style={styles.searchButton} onPress={handleSearch}>
//             <Text style={styles.searchButtonText}>Search</Text>
//           </Pressable>
//           <FlashList
//             data={sections}
//             estimatedItemSize={150}
//             keyExtractor={(item, index) => index.toString()}
//             contentContainerStyle={{ paddingBottom: 100, paddingHorizontal: 20 }}
//             renderItem={({ item }) => (
//               <View style={{ marginBottom: 20 }}>
//                 <Text style={styles.resultTitle}>{item.title}</Text>
//                 <Markdown style={markdownStyles}>{item.content}</Markdown>
//               </View>
//             )}
//             ListEmptyComponent={() =>
//               isLoading ? (
//                 <ActivityIndicator size="large" color={Colors.primary} style={{ marginTop: 20 }} />
//               ) : error ? (
//                 <Text style={styles.errorText}>{error}</Text>
//               ) : null
//             }
//             ListFooterComponent={() =>
//               sections.length > 0 ? (
//                 <Text style={styles.disclaimerText}>
//                   ⚠️ Disclaimer: This information was retrieved using AI to search the Practical
//                   Guidelines for Dispensing issued by the Uganda Ministry of Health. It may not be
//                   fully accurate— please verify with official sources.
//                 </Text>
//               ) : null
//             }
//           />
//         </View>
//       </View>
//     </TouchableWithoutFeedback>
//   );
// };

// export default DrugSearchScreen;

// const styles = StyleSheet.create({
//   wrapper: {
//     flex: 1,
//     backgroundColor: Colors.primaryLight,
//   },
//   header: {
//     backgroundColor: Colors.primary,
//     paddingTop: 50,
//     paddingBottom: 20,
//     borderBottomLeftRadius: 25,
//     borderBottomRightRadius: 25,
//   },
//   headerContent: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: 20,
//   },
//   pageTitle: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#fff',
//   },
//   backIcon: {
//     padding: 4,
//   },
//   container: {
//     flex: 1,
//     paddingHorizontal: 20,
//     paddingTop: 20,
//   },
//   input: {
//     backgroundColor: '#fff',
//     padding: 14,
//     borderRadius: 10,
//     fontSize: 16,
//     borderWidth: 1,
//     borderColor: '#ccc',
//     marginBottom: 12,
//   },
//   searchButton: {
//     backgroundColor: Colors.primary,
//     paddingVertical: 14,
//     borderRadius: 8,
//     alignItems: 'center',
//     marginBottom: 16,
//   },
//   searchButtonText: {
//     color: '#fff',
//     fontWeight: 'bold',
//     fontSize: 16,
//   },
//   resultContainer: {
//     flex: 1,
//   },
//   errorText: {
//     color: 'red',
//     textAlign: 'center',
//     marginTop: 20,
//     fontSize: 16,
//   },
//   disclaimerText: {
//     fontSize: 12,
//     color: '#666',
//     fontStyle: 'italic',
//     marginTop: 10,
//     textAlign: 'center',
//     paddingHorizontal: 10,
//   },
// });

// const markdownStyles = {
//   heading3: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: Colors.primary,
//     marginBottom: 10,
//   },
//   paragraph: {
//     fontSize: 16,
//     color: '#333',
//     marginBottom: 8,
//   },
//   strong: {
//     fontWeight: 'bold',
//   },
//   listItem: {
//     flexDirection: 'row',
//     alignItems: 'flex-start',
//   },
// };
