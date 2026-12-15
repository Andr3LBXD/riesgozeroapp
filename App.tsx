import { useMemo, useState } from 'react';
import { Alert, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaintenanceAdvisorCard from './src/components/MaintenanceAdvisorCard';
import PhotoPickerCard, { type PhotoSelection } from './src/components/PhotoPickerCard';
import RiskMeter from './src/components/RiskMeter';
import SafetyChecklist from './src/components/SafetyChecklist';
import TechnicalSummary from './src/components/TechnicalSummary';
import { checklists, categoryLabels } from './src/data/checklists';
import type {
  Category,
  ChecklistItem,
  MaintenancePlan,
  RiskAnalysis,
  SavedInspection,
} from './src/types';

const categories: Category[] = ['hogar', 'educacion', 'taller', 'comunidad'];

export default function App() {
  const [category, setCategory] = useState<Category>('hogar');
  const [items, setItems] = useState<ChecklistItem[]>(() =>
    checklists.hogar.map((item) => ({ ...item, status: 'sin_evaluar' })),
  );
  const [photo, setPhoto] = useState<PhotoSelection | null>(null);
  const [history, setHistory] = useState<SavedInspection[]>([]);
  const [maintenancePlans, setMaintenancePlans] = useState<MaintenancePlan[]>([]);
  const [advisorRevision, setAdvisorRevision] = useState(0);

  const analysis = useMemo<RiskAnalysis>(() => {
    const evaluated = items.filter((item) => item.status !== 'sin_evaluar');
    const criticalCount = items.filter((item) => item.status === 'critico').length;
    const observationCount = items.filter((item) => item.status === 'observacion').length;
    const safeCount = items.filter((item) => item.status === 'cumple').length;
    const points = criticalCount * 100 + observationCount * 40;
    const percentage = evaluated.length === 0 ? 0 : Math.round(points / evaluated.length);

    return {
      percentage,
      level: percentage <= 30 ? 'BAJO' : percentage <= 60 ? 'MODERADO' : 'ALTO',
      evaluatedCount: evaluated.length,
      totalCount: items.length,
      criticalCount,
      observationCount,
      safeCount,
    };
  }, [items]);

  const changeCategory = (nextCategory: Category) => {
    setCategory(nextCategory);
    setItems(checklists[nextCategory].map((item) => ({ ...item, status: 'sin_evaluar' })));
    setPhoto(null);
    setMaintenancePlans([]);
    setAdvisorRevision((revision) => revision + 1);
  };

  const changeItemStatus = (itemId: string, status: ChecklistItem['status']) => {
    setItems((current) =>
      current.map((item) => (item.id === itemId ? { ...item, status } : item)),
    );
  };

  const saveInspection = () => {
    if (analysis.evaluatedCount === 0) {
      Alert.alert('Aún no hay evaluación', 'Marca al menos un punto antes de guardar.');
      return;
    }

    const inspection: SavedInspection = {
      id: `${Date.now()}`,
      category,
      createdAt: new Date().toISOString(),
      analysis,
      items: items.map((item) => ({ ...item })),
      photoUri: photo?.uri ?? undefined,
      maintenancePlans: maintenancePlans.map((plan) => ({ ...plan, steps: [...plan.steps] })),
    };
    setHistory((current) => [inspection, ...current]);
    Alert.alert('Inspección guardada', 'La evaluación quedó disponible en el historial de esta sesión.');
  };

  const resetInspection = () => {
    setItems(checklists[category].map((item) => ({ ...item, status: 'sin_evaluar' })));
    setPhoto(null);
    setMaintenancePlans([]);
    setAdvisorRevision((revision) => revision + 1);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <View style={styles.brandIcon}>
              <Ionicons name="shield-checkmark" size={23} color="#FFFFFF" />
            </View>
            <View>
              <Text style={styles.brandName}>RiesgoCero</Text>
              <Text style={styles.version}>MVP Pre-v1.0.0</Text>
            </View>
          </View>
          <Text style={styles.headerTitle}>Inspección de seguridad</Text>
          <Text style={styles.headerSubtitle}>
            Identifica riesgos y prioriza acciones para espacios más seguros.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionEyebrow}>01 · ENTORNO</Text>
          <Text style={styles.sectionTitle}>¿Qué espacio vas a evaluar?</Text>
          <View style={styles.categoryGrid}>
            {categories.map((option) => {
              const selected = category === option;
              const icon = {
                hogar: 'home-outline',
                educacion: 'school-outline',
                taller: 'construct-outline',
                comunidad: 'people-outline',
              }[option] as 'home-outline' | 'school-outline' | 'construct-outline' | 'people-outline';

              return (
                <TouchableOpacity
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  key={option}
                  onPress={() => changeCategory(option)}
                  style={[styles.categoryButton, selected && styles.categoryButtonSelected]}
                >
                  <Ionicons name={icon} size={19} color={selected ? '#087F68' : '#718096'} />
                  <Text style={[styles.categoryText, selected && styles.categoryTextSelected]}>
                    {categoryLabels[option]}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <RiskMeter analysis={analysis} />
        <PhotoPickerCard photo={photo} onPhotoChange={setPhoto} />
        <SafetyChecklist items={items} onStatusChange={changeItemStatus} />
        <MaintenanceAdvisorCard
          category={category}
          hasPhoto={photo !== null}
          key={`${category}-${advisorRevision}`}
          onAppendActions={(plan) => setMaintenancePlans((current) => [...current, plan])}
        />
        <TechnicalSummary
          analysis={analysis}
          items={items}
          maintenancePlans={maintenancePlans}
          onReset={resetInspection}
          onSave={saveInspection}
        />

        <View style={styles.historySection}>
          <View style={styles.historyHeader}>
            <View>
              <Text style={styles.sectionEyebrow}>REGISTRO LOCAL</Text>
              <Text style={styles.sectionTitle}>Historial de sesión</Text>
            </View>
            <View style={styles.historyCount}>
              <Text style={styles.historyCountText}>{history.length}</Text>
            </View>
          </View>
          {history.length === 0 ? (
            <View style={styles.emptyHistory}>
              <Ionicons name="time-outline" size={21} color="#8290A2" />
              <Text style={styles.emptyHistoryText}>Las inspecciones que guardes aparecerán aquí.</Text>
            </View>
          ) : (
            history.map((inspection) => (
              <View key={inspection.id} style={styles.historyCard}>
                <View style={styles.historyIcon}>
                  <Ionicons name="clipboard-outline" size={19} color="#087F68" />
                </View>
                <View style={styles.historyDetails}>
                  <Text style={styles.historyCategory}>{categoryLabels[inspection.category]}</Text>
                  <Text style={styles.historyDate}>
                    {new Date(inspection.createdAt).toLocaleString('es-EC', {
                      day: '2-digit',
                      month: 'short',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                    {inspection.maintenancePlans?.length
                      ? ` · ${inspection.maintenancePlans.length} plan(es)`
                      : ''}
                  </Text>
                </View>
                <View style={[styles.historyScore, { backgroundColor: scoreColor(inspection.analysis.level) }]}>
                  <Text style={styles.historyScoreText}>{inspection.analysis.percentage}%</Text>
                </View>
              </View>
            ))
          )}
        </View>
        <Text style={styles.footer}>RiesgoCero · Prevención para todos</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function scoreColor(level: RiskAnalysis['level']) {
  if (level === 'ALTO') return '#FDE8E7';
  if (level === 'MODERADO') return '#FFF2D8';
  return '#E2F5EF';
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F7F6',
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 36,
  },
  header: {
    backgroundColor: '#103D3A',
    borderRadius: 24,
    padding: 21,
    marginBottom: 22,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  brandIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#087F68',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },
  brandName: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  version: {
    color: '#B8D5CF',
    fontSize: 11,
    marginTop: 2,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 25,
    lineHeight: 31,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    color: '#D5E5E1',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 7,
  },
  section: {
    marginBottom: 19,
  },
  sectionEyebrow: {
    color: '#07816A',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.1,
    marginBottom: 6,
  },
  sectionTitle: {
    color: '#173A38',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
    marginHorizontal: -4,
  },
  categoryButton: {
    width: '48%',
    minHeight: 48,
    backgroundColor: '#FFFFFF',
    borderColor: '#E5ECE9',
    borderWidth: 1,
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    margin: '1%',
  },
  categoryButtonSelected: {
    borderColor: '#43B49D',
    backgroundColor: '#EAF7F3',
  },
  categoryText: {
    color: '#5D6A76',
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 8,
  },
  categoryTextSelected: {
    color: '#087F68',
    fontWeight: '800',
  },
  historySection: {
    marginTop: 24,
  },
  historyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  historyCount: {
    width: 31,
    height: 31,
    borderRadius: 16,
    backgroundColor: '#E4F2EE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  historyCountText: {
    color: '#087F68',
    fontSize: 13,
    fontWeight: '800',
  },
  emptyHistory: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#E8EEEB',
    borderWidth: 1,
    borderRadius: 15,
    paddingHorizontal: 15,
  },
  emptyHistoryText: {
    color: '#718096',
    fontSize: 12,
    lineHeight: 18,
    flex: 1,
    marginLeft: 10,
  },
  historyCard: {
    minHeight: 68,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#E8EEEB',
    borderWidth: 1,
    borderRadius: 15,
    paddingHorizontal: 13,
    paddingVertical: 10,
    marginBottom: 8,
  },
  historyIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#EAF7F3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  historyDetails: {
    flex: 1,
    marginLeft: 11,
  },
  historyCategory: {
    color: '#173A38',
    fontSize: 13,
    fontWeight: '700',
  },
  historyDate: {
    color: '#8290A2',
    fontSize: 11,
    marginTop: 3,
  },
  historyScore: {
    minWidth: 49,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 9,
    alignItems: 'center',
  },
  historyScoreText: {
    color: '#173A38',
    fontSize: 12,
    fontWeight: '800',
  },
  footer: {
    color: '#94A09F',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 24,
  },
});
