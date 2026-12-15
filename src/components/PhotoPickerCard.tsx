import {
  Alert,
  Image,
  type ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';

export interface PhotoSelection {
  source: ImageSourcePropType;
  uri: string | null;
  isDemo: boolean;
}

interface PhotoPickerCardProps {
  photo: PhotoSelection | null;
  onPhotoChange: (selection: PhotoSelection | null) => void;
}

const demoImage = require('../../assets/icon.png') as ImageSourcePropType;

export default function PhotoPickerCard({ photo, onPhotoChange }: PhotoPickerCardProps) {
  const selectImage = async (source: 'camera' | 'gallery') => {
    try {
      const permission =
        source === 'camera'
          ? await ImagePicker.requestCameraPermissionsAsync()
          : await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          'Permiso necesario',
          source === 'camera'
            ? 'Permite el acceso a la cámara para tomar una foto.'
            : 'Permite el acceso a tus fotos para elegir una imagen.',
        );
        return;
      }

      const result =
        source === 'camera'
          ? await ImagePicker.launchCameraAsync({ mediaTypes: ['images'], quality: 0.8 })
          : await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.8 });

      if (!result.canceled && result.assets[0]) {
        const selection: PhotoSelection = {
          source: { uri: result.assets[0].uri },
          uri: result.assets[0].uri,
          isDemo: false,
        };
        onPhotoChange(selection);
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Intenta nuevamente.';
      Alert.alert('No se pudo cargar la imagen', message);
    }
  };

  const useDemoImage = () => {
    const selection: PhotoSelection = { source: demoImage, uri: null, isDemo: true };
    onPhotoChange(selection);
  };

  const discardPhoto = () => {
    onPhotoChange(null);
  };

  return (
    <View style={styles.card}>
      <View style={styles.heading}>
        <View style={styles.headingIcon}>
          <Ionicons name="camera-outline" size={19} color="#087F68" />
        </View>
        <View style={styles.headingCopy}>
          <Text style={styles.title}>Evidencia visual</Text>
          <Text style={styles.subtitle}>Añade una foto del espacio evaluado (opcional).</Text>
        </View>
      </View>

      {photo ? (
        <View style={styles.previewWrap}>
          <Image source={photo.source} style={styles.preview} resizeMode="cover" />
          {photo.isDemo && <Text style={styles.demoBadge}>DEMO</Text>}
          <TouchableOpacity
            accessibilityLabel="Descartar imagen"
            accessibilityRole="button"
            onPress={discardPhoto}
            style={styles.discardButton}
          >
            <Ionicons name="close" size={17} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.actions}>
          <TouchableOpacity
            accessibilityRole="button"
            onPress={() => void selectImage('camera')}
            style={styles.actionButton}
          >
            <Ionicons name="camera" size={17} color="#087F68" />
            <Text style={styles.actionText}>Cámara</Text>
          </TouchableOpacity>
          <TouchableOpacity
            accessibilityRole="button"
            onPress={() => void selectImage('gallery')}
            style={styles.actionButton}
          >
            <Ionicons name="images-outline" size={17} color="#087F68" />
            <Text style={styles.actionText}>Galería</Text>
          </TouchableOpacity>
          <TouchableOpacity
            accessibilityRole="button"
            onPress={useDemoImage}
            style={styles.demoButton}
          >
            <Ionicons name="sparkles-outline" size={16} color="#687A87" />
            <Text style={styles.demoText}>Demo</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E7EEEB',
    borderWidth: 1,
    borderRadius: 19,
    padding: 15,
    marginBottom: 16,
  },
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headingIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#EAF7F3',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  headingCopy: {
    flex: 1,
  },
  title: {
    color: '#173A38',
    fontSize: 15,
    fontWeight: '800',
  },
  subtitle: {
    color: '#8290A2',
    fontSize: 11,
    marginTop: 3,
  },
  actions: {
    flexDirection: 'row',
    marginTop: 14,
  },
  actionButton: {
    flex: 1,
    minHeight: 42,
    backgroundColor: '#EFF8F5',
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginRight: 7,
  },
  actionText: {
    color: '#087F68',
    fontSize: 11,
    fontWeight: '700',
    marginLeft: 5,
  },
  demoButton: {
    minHeight: 42,
    paddingHorizontal: 10,
    borderColor: '#E5ECE9',
    borderWidth: 1,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  demoText: {
    color: '#687A87',
    fontSize: 11,
    fontWeight: '700',
    marginLeft: 4,
  },
  previewWrap: {
    height: 176,
    marginTop: 13,
    borderRadius: 13,
    overflow: 'hidden',
    backgroundColor: '#EAF0EE',
  },
  preview: {
    width: '100%',
    height: '100%',
  },
  demoBadge: {
    position: 'absolute',
    left: 9,
    bottom: 9,
    overflow: 'hidden',
    backgroundColor: '#173A38',
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.6,
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 8,
  },
  discardButton: {
    position: 'absolute',
    top: 9,
    right: 9,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(23, 58, 56, 0.82)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
