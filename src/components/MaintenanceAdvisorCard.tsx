import { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { Category, MaintenancePlan, MaintenanceUrgency } from '../types';
import { generateMaintenancePlan } from '../utils/maintenanceAdvisor';

interface MaintenanceAdvisorCardProps {
  category: Category;
  hasPhoto: boolean;
  onAppendActions: (plan: MaintenancePlan) => void;
}

const examplePrompts = [
  'Chispa en un tomacorriente',
  'Humedad y fuga de agua',
  'Piso resbaloso en escalera',
  'Guarda suelta en una máquina',
  'Ventilación deficiente',
];

export default function MaintenanceAdvisorCard({
  category,
  hasPhoto,
  onAppendActions,
}: MaintenanceAdvisorCardProps) {
  const [description, setDescription] = useState('');
  const [plan, setPlan] = useState<MaintenancePlan | null>(null);
  const [appended, setAppended] = useState(false);

  const generatePlan = () => {
    setPlan(generateMaintenancePlan({ category, description, hasPhoto }));
    setAppended(false);
  };

  const appendActions = () => {
    if (!plan) return;
    onAppendActions(plan);
    setAppended(true);
  };

  return (
    <View style={styles.card}>
      <View style={styles.heading}>
        <View style={styles.headingIcon}>
          <Ionicons name="construct-outline" size={19} color="#087F68" />
        </View>
        <View style={styles.headingCopy}>
          <Text style={styles.eyebrow}>03 · MANTENIMIENTO ASISTIDO</Text>
          <Text style={styles.title}>Describe el problema</Text>
        </View>
      </View>

      <Text style={styles.helper}>
        Recibe pasos sugeridos en el dispositivo, sin enviar datos a internet.
      </Text>

      <View style={styles.photoStatus}>
        <Ionicons
          name={hasPhoto ? 'image' : 'image-outline'}
          size={16}
          color={hasPhoto ? '#087F68' : '#8290A2'}
        />
        <Text style={[styles.photoStatusText, hasPhoto && styles.photoStatusAttached]}>
          {hasPhoto ? 'Evidencia fotográfica adjunta' : 'Sin evidencia fotográfica'}
        </Text>
      </View>
      <Text style={styles.photoNote}>
        La foto sirve como referencia visual; no se analiza automáticamente.
      </Text>

      <TextInput
        accessibilityLabel="Descripción del problema de mantenimiento"
        multiline
        maxLength={500}
        onChangeText={(value) => {
          setDescription(value);
          setPlan(null);
          setAppended(false);
        }}
        placeholder="Ej. Hay una fuga de agua cerca de una toma eléctrica..."
        placeholderTextColor="#9AA6A6"
        style={styles.input}
        textAlignVertical="top"
        value={description}
      />
      <Text style={styles.characterCount}>{description.length}/500</Text>

      <Text style={styles.examplesLabel}>Prueba con un ejemplo</Text>
      <ScrollView
        contentContainerStyle={styles.chipsContent}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chips}
      >
        {examplePrompts.map((prompt) => (
          <TouchableOpacity
            accessibilityRole="button"
            key={prompt}
            onPress={() => {
              setDescription(prompt);
              setPlan(null);
              setAppended(false);
            }}
            style={styles.chip}
          >
            <Text style={styles.chipText}>{prompt}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <TouchableOpacity
        accessibilityRole="button"
        onPress={generatePlan}
        style={styles.generateButton}
      >
        <Ionicons name="sparkles-outline" size={17} color="#FFFFFF" />
        <Text style={styles.generateButtonText}>Generar mantenimiento</Text>
      </TouchableOpacity>

      {plan && (
        <View style={styles.plan}>
          <View style={styles.planTitleRow}>
            <Text style={styles.planTitle}>{plan.title}</Text>
            <UrgencyBadge urgency={plan.urgency} />
          </View>
          <Text style={styles.diagnosis}>{plan.diagnosis}</Text>

          <Text style={styles.planSectionTitle}>Pasos sugeridos</Text>
          {plan.steps.map((step, index) => (
            <View key={`${index}-${step}`} style={styles.step}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{index + 1}</Text>
              </View>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}

          <View style={styles.preventiveBox}>
            <Ionicons name="shield-checkmark-outline" size={16} color="#087F68" />
            <Text style={styles.preventiveText}>
              <Text style={styles.preventiveLabel}>Prevención: </Text>
              {plan.preventiveMeasure}
            </Text>
          </View>

          <TouchableOpacity
            accessibilityRole="button"
            disabled={appended}
            onPress={appendActions}
            style={[styles.appendButton, appended && styles.appendedButton]}
          >
            <Ionicons
              name={appended ? 'checkmark-circle-outline' : 'copy-outline'}
              size={17}
              color={appended ? '#087F68' : '#FFFFFF'}
            />
            <Text style={[styles.appendButtonText, appended && styles.appendedButtonLabel]}>
              {appended ? 'Acciones anexadas al resumen' : 'Anexar al resumen técnico'}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

function UrgencyBadge({ urgency }: { urgency: MaintenanceUrgency }) {
  const colors = urgencyColors(urgency);
  return (
    <View style={[styles.urgencyBadge, { backgroundColor: colors.background }]}>
      <Text style={[styles.urgencyText, { color: colors.foreground }]}>{urgency}</Text>
    </View>
  );
}

function urgencyColors(urgency: MaintenanceUrgency) {
  if (urgency === 'INMEDIATA') return { foreground: '#B63D38', background: '#FDEBE9' };
  if (urgency === 'ALTA') return { foreground: '#A96A0A', background: '#FFF1D8' };
  if (urgency === 'MEDIA') return { foreground: '#496A9B', background: '#EAF0FA' };
  return { foreground: '#087F68', background: '#E6F6F0' };
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E7EEEB',
    borderWidth: 1,
    borderRadius: 19,
    padding: 16,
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
  eyebrow: {
    color: '#07816A',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  title: {
    color: '#173A38',
    fontSize: 17,
    fontWeight: '800',
  },
  helper: {
    color: '#718096',
    fontSize: 11,
    lineHeight: 16,
    marginTop: 10,
  },
  photoStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  photoStatusText: {
    color: '#8290A2',
    fontSize: 11,
    fontWeight: '700',
    marginLeft: 6,
  },
  photoStatusAttached: {
    color: '#087F68',
  },
  photoNote: {
    color: '#9AA6A6',
    fontSize: 10,
    lineHeight: 15,
    marginTop: 4,
  },
  input: {
    minHeight: 94,
    borderColor: '#E4ECE8',
    borderWidth: 1,
    borderRadius: 12,
    backgroundColor: '#FAFCFB',
    color: '#173A38',
    fontSize: 12,
    lineHeight: 18,
    paddingHorizontal: 12,
    paddingTop: 11,
    paddingBottom: 10,
    marginTop: 12,
  },
  characterCount: {
    alignSelf: 'flex-end',
    color: '#9AA6A6',
    fontSize: 9,
    marginTop: 4,
  },
  examplesLabel: {
    color: '#687A87',
    fontSize: 10,
    fontWeight: '700',
    marginTop: 10,
  },
  chips: {
    marginTop: 8,
  },
  chipsContent: {
    paddingRight: 2,
  },
  chip: {
    backgroundColor: '#F0F6F4',
    borderColor: '#E2ECE8',
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 7,
    marginRight: 7,
  },
  chipText: {
    color: '#4F6F68',
    fontSize: 10,
    fontWeight: '600',
  },
  generateButton: {
    minHeight: 44,
    backgroundColor: '#087F68',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 13,
  },
  generateButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
    marginLeft: 7,
  },
  plan: {
    borderTopColor: '#EAF0ED',
    borderTopWidth: 1,
    marginTop: 15,
    paddingTop: 14,
  },
  planTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  planTitle: {
    flex: 1,
    color: '#173A38',
    fontSize: 14,
    fontWeight: '800',
    marginRight: 8,
  },
  urgencyBadge: {
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  urgencyText: {
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 0.3,
  },
  diagnosis: {
    color: '#687A87',
    fontSize: 11,
    lineHeight: 17,
    marginTop: 8,
  },
  planSectionTitle: {
    color: '#173A38',
    fontSize: 11,
    fontWeight: '800',
    marginTop: 14,
    marginBottom: 8,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  stepNumber: {
    width: 19,
    height: 19,
    borderRadius: 7,
    backgroundColor: '#EFF8F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  stepNumberText: {
    color: '#087F68',
    fontSize: 9,
    fontWeight: '800',
  },
  stepText: {
    flex: 1,
    color: '#687A87',
    fontSize: 10,
    lineHeight: 15,
    paddingTop: 1,
  },
  preventiveBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#EFF8F5',
    borderRadius: 10,
    padding: 10,
    marginTop: 5,
  },
  preventiveText: {
    flex: 1,
    color: '#4F6F68',
    fontSize: 10,
    lineHeight: 15,
    marginLeft: 7,
  },
  preventiveLabel: {
    color: '#087F68',
    fontWeight: '800',
  },
  appendButton: {
    minHeight: 41,
    backgroundColor: '#173A38',
    borderRadius: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  appendedButton: {
    backgroundColor: '#E6F6F0',
  },
  appendButtonText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
    marginLeft: 6,
  },
  appendedButtonLabel: {
    color: '#087F68',
  },
});
