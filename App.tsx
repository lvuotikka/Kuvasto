import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  Image,
  Pressable,
  Modal,
  Alert,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';

// Sovelluksen viikonpäivät
const weekdays = ['ma', 'ti', 'ke', 'to', 'pe', 'la', 'su'];

// Kuukauden esimerkkipäivät
const initialPhotos: (string | null)[] = [
  'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=300',
  null,
  'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=300',
  'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=300',
  null,
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=300',
  'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=300',
  null,
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300',
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=300',
  null,
  'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=300',
  null,
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=300',
  'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=300',
  null,
  'https://images.unsplash.com/photo-1448375240586-882707db888b?w=300',
  'https://images.unsplash.com/photo-1472396961693-142e6e269027?w=300',
  null,
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=300',
  'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=300',
  null,
];

// Yhden päivän kuvan näyttävä komponentti
function DayCircle({
  photo,
  onPress,
}: {
  photo: string | null;
  onPress: () => void;
}) {
  return (
    <Pressable style={styles.dayCircle} onPress={onPress}>
      {photo ? (
        <Image source={{ uri: photo }} style={styles.photo} />
      ) : (
        <View style={styles.emptyCircle} />
      )}
    </Pressable>
  );
}

export default function App() {
  // Kalenterin kuvat tallennetaan tilaan
  const [photos, setPhotos] = useState(initialPhotos);

  // Alavalikon aktiivinen välilehti
  const [activeTab, setActiveTab] = useState('calendar');

  // Valitun päivän indeksi ja valikon näkyvyys
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  // Avataan päivän kuvan lisäysvalikko
  function openPhotoMenu(index: number) {
    setSelectedDay(index);
    setModalVisible(true);
  }

  // Tallennetaan valittu kuva kyseiselle päivälle
  function savePhoto(uri: string) {
    if (selectedDay === null) return;

    setPhotos((previousPhotos) =>
      previousPhotos.map((photo, index) =>
        index === selectedDay ? uri : photo
      )
    );

    setModalVisible(false);
  }

  // Avataan puhelimen kuvakirjasto
  async function chooseFromLibrary() {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        'Permission required',
        'Please allow access to your photo library.'
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      savePhoto(result.assets[0].uri);
    }
  }

  // Avataan puhelimen kamera
  async function takePhoto() {
    const permission =
      await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        'Permission required',
        'Please allow access to your camera.'
      );
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      savePhoto(result.assets[0].uri);
    }
  }

  return (
    <ImageBackground
      source={{
        uri: 'https://images.unsplash.com/photo-1672153920078-057c3e9c456d?auto=format&fit=crop&w=1200&q=85',
      }}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <StatusBar style="light" />

        {/* Kalenterinäkymä */}
        {activeTab === 'calendar' && (
          <View style={styles.content}>
            <Text style={styles.monthTitle}>joulukuu</Text>
            <Text style={styles.year}>2026</Text>

            {/* Viikonpäivät */}
            <View style={styles.weekdays}>
              {weekdays.map((day) => (
                <Text key={day} style={styles.weekday}>
                  {day}
                </Text>
              ))}
            </View>

            {/* Kalenterin kuvaympyrät */}
            <View style={styles.calendar}>
              {photos.map((photo, index) => (
                <View key={index} style={styles.calendarDay}>
                  <DayCircle
                    photo={photo}
                    onPress={() => openPhotoMenu(index)}
                  />
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Arkistonäkymä */}
        {activeTab === 'archive' && (
          <View style={styles.archive}>
            <Text style={styles.monthTitle}>archive</Text>
            <Text style={styles.archiveText}>
              Your memories will live here.
            </Text>
          </View>
        )}

        {/* Alavalikko */}
        <View style={styles.bottomNav}>
          <Pressable
            style={styles.navItem}
            onPress={() => setActiveTab('calendar')}
          >
            <Text
              style={[
                styles.navText,
                activeTab === 'calendar' && styles.activeNavText,
              ]}
            >
              Calendar
            </Text>
            {activeTab === 'calendar' && (
              <View style={styles.activeIndicator} />
            )}
          </Pressable>

          <Pressable
            style={styles.navItem}
            onPress={() => setActiveTab('archive')}
          >
            <Text
              style={[
                styles.navText,
                activeTab === 'archive' && styles.activeNavText,
              ]}
            >
              Archive
            </Text>
            {activeTab === 'archive' && (
              <View style={styles.activeIndicator} />
            )}
          </Pressable>
        </View>

        {/* Kuvan lisäysvalikko */}
        <Modal
          visible={modalVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setModalVisible(false)}
        >
          <Pressable
            style={styles.modalBackground}
            onPress={() => setModalVisible(false)}
          >
            <Pressable
              style={styles.modalContent}
              onPress={(event) => event.stopPropagation()}
            >
              <Text style={styles.modalTitle}>Add a memory</Text>

              <Pressable
                style={styles.optionButton}
                onPress={takePhoto}
              >
                <Text style={styles.optionText}>Take a photo</Text>
              </Pressable>

              <Pressable
                style={styles.optionButton}
                onPress={chooseFromLibrary}
              >
                <Text style={styles.optionText}>
                  Choose from library
                </Text>
              </Pressable>

              <Pressable
                style={styles.cancelButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>
            </Pressable>
          </Pressable>
        </Modal>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.20)',
    paddingTop: 100,
    paddingHorizontal: 16,
  },
  content: {
    flex: 1,
  },
  monthTitle: {
    color: '#fff',
    fontSize: 30,
    fontStyle: 'italic',
    textAlign: 'center',
    fontWeight: '300',
  },
  year: {
    color: '#fff',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 35,
  },
  weekdays: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 28,
  },
  weekday: {
    color: '#fff',
    fontSize: 15,
    width: '14.28%',
    textAlign: 'center',
  },
  calendar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    rowGap: 28,
  },
  calendarDay: {
    width: '14.28%',
    alignItems: 'center',
    marginBottom: 4,
  },
  dayCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    overflow: 'hidden',
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  emptyCircle: {
    flex: 1,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 24,
  },
  archive: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 40,
  },
  archiveText: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
    marginTop: 20,
  },
  bottomNav: {
    height: 65,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.25)',
    marginHorizontal: -16,
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
  },
  navItem: {
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 100,
  },
  navText: {
    color: 'rgba(255, 255, 255, 0.65)',
    fontSize: 14,
    letterSpacing: 0.5,
  },
  activeNavText: {
    color: '#fff',
  },
  activeIndicator: {
    width: 22,
    height: 2,
    backgroundColor: '#fff',
    marginTop: 6,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  modalContent: {
    width: '100%',
    backgroundColor: '#F5F0E8',
    borderRadius: 18,
    padding: 24,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 21,
    color: '#51483F',
    fontWeight: '400',
    marginBottom: 22,
  },
  optionButton: {
    width: '100%',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#DDD4C8',
    alignItems: 'center',
  },
  optionText: {
    fontSize: 16,
    color: '#51483F',
  },
  cancelButton: {
    marginTop: 12,
    padding: 12,
  },
  cancelText: {
    color: '#8B7462',
    fontSize: 15,
  },
});