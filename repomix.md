This file is a merged representation of a subset of the codebase, containing files not matching ignore patterns, combined into a single document by Repomix.

# File Summary

## Purpose
This file contains a packed representation of a subset of the repository's contents that is considered the most important context.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.

## File Format
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  a. A header with the file path (## File: path/to/file)
  b. The full contents of the file in a code block

## Usage Guidelines
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.

## Notes
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Files matching these patterns are excluded: node_modules/**, .expo/**, dist/**, build/**
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)

# Directory Structure
````
assets/
  android-icon-background.png
  android-icon-foreground.png
  android-icon-monochrome.png
  favicon.png
  icon.png
  splash-icon.png
src/
  components/
    InspectionHistory.tsx
    MaintenanceAdvisorCard.tsx
    PhotoPickerCard.tsx
    RiskMeter.tsx
    SafetyChecklist.tsx
    TechnicalSummary.tsx
  data/
    checklists.ts
  types/
    index.ts
  utils/
    maintenanceAdvisor.ts
.gitignore
AGENTS.md
app.json
App.tsx
eslint.config.js
index.ts
LICENSE
package.json
README.md
tsconfig.json
````

# Files

## File: src/components/InspectionHistory.tsx
````typescript
import { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { categoryLabels } from '../data/checklists';
import type { ChecklistItem, EvaluationStatus, RiskAnalysis, SavedInspection } from '../types';

interface InspectionHistoryProps {
  inspections: SavedInspection[];
  onDeleteInspection: (id: string) => void;
  onClearHistory: () => void;
}

export default function InspectionHistory({
  inspections,
  onDeleteInspection,
  onClearHistory,
}: InspectionHistoryProps) {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set());

  const toggleInspection = (id: string) => {
    setExpandedIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const confirmDelete = (inspection: SavedInspection) => {
    Alert.alert(
      'Eliminar inspección',
      `¿Quieres eliminar la evaluación de ${categoryLabels[inspection.category]}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => {
            onDeleteInspection(inspection.id);
            setExpandedIds((current) => {
              const next = new Set(current);
              next.delete(inspection.id);
              return next;
            });
          },
        },
      ],
    );
  };

  const confirmClear = () => {
    Alert.alert(
      'Limpiar historial',
      `Se eliminarán las ${inspections.length} inspecciones guardadas en esta sesión.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Limpiar historial',
          style: 'destructive',
          onPress: () => {
            onClearHistory();
            setExpandedIds(new Set());
          },
        },
      ],
    );
  };

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.eyebrow}>REGISTRO LOCAL</Text>
          <Text style={styles.sectionTitle}>Historial de sesión</Text>
        </View>
        <View style={styles.headerActions}>
          <View style={styles.countBadge}>
            <Text style={styles.countText}>{inspections.length}</Text>
          </View>
          {inspections.length > 0 && (
            <TouchableOpacity
              accessibilityLabel="Limpiar todo el historial"
              accessibilityRole="button"
              onPress={confirmClear}
              style={styles.clearButton}
            >
              <Ionicons name="trash-outline" size={15} color="#B63D38" />
              <Text style={styles.clearButtonText}>Limpiar</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {inspections.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons name="time-outline" size={21} color="#8290A2" />
          <Text style={styles.emptyText}>Las inspecciones que guardes aparecerán aquí.</Text>
        </View>
      ) : (
        inspections.map((inspection) => {
          const expanded = expandedIds.has(inspection.id);
          const colors = riskColors(inspection.analysis.level);
          return (
            <View key={inspection.id} style={styles.inspectionCard}>
              <View style={styles.inspectionHeader}>
                <TouchableOpacity
                  accessibilityRole="button"
                  accessibilityState={{ expanded }}
                  onPress={() => toggleInspection(inspection.id)}
                  style={styles.expandButton}
                >
                  <View style={styles.inspectionIcon}>
                    <Ionicons name="clipboard-outline" size={19} color="#087F68" />
                  </View>
                  <View style={styles.inspectionSummary}>
                    <Text style={styles.categoryName}>{categoryLabels[inspection.category]}</Text>
                    <Text style={styles.dateText}>{inspection.localDateTime}</Text>
                    <Text style={styles.metadataText}>
                      {inspection.hasPhoto
                        ? inspection.photoIsDemo
                          ? 'Foto Demo'
                          : 'Foto adjunta'
                        : 'Sin foto'}
                      {inspection.maintenancePlans?.length
                        ? ` · ${inspection.maintenancePlans.length} plan(es)`
                        : ' · Sin plan anexado'}
                    </Text>
                  </View>
                  <View style={[styles.scoreBadge, { backgroundColor: colors.background }]}>
                    <Text style={[styles.scoreText, { color: colors.foreground }]}>
                      {inspection.analysis.percentage}%
                    </Text>
                    <Text style={[styles.levelText, { color: colors.foreground }]}>
                      {inspection.analysis.level}
                    </Text>
                  </View>
                  <Ionicons
                    name={expanded ? 'chevron-up' : 'chevron-down'}
                    size={17}
                    color="#8290A2"
                    style={styles.chevron}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  accessibilityLabel={`Eliminar inspección de ${categoryLabels[inspection.category]}`}
                  accessibilityRole="button"
                  onPress={() => confirmDelete(inspection)}
                  style={styles.deleteButton}
                >
                  <Ionicons name="trash-outline" size={17} color="#B63D38" />
                </TouchableOpacity>
              </View>
              {expanded && <InspectionDetails inspection={inspection} />}
            </View>
          );
        })
      )}
    </View>
  );
}

function InspectionDetails({ inspection }: { inspection: SavedInspection }) {
  const unevaluatedCount = inspection.analysis.totalCount - inspection.analysis.evaluatedCount;

  return (
    <View style={styles.details}>
      <Text style={styles.detailsHeading}>Resumen de evaluación</Text>
      <View style={styles.countsRow}>
        <SummaryCount value={inspection.analysis.safeCount} label="Seguros" tone="safe" />
        <SummaryCount value={inspection.analysis.observationCount} label="Medios" tone="medium" />
        <SummaryCount value={inspection.analysis.criticalCount} label="Críticos" tone="critical" />
        <SummaryCount value={unevaluatedCount} label="Pendientes" tone="pending" />
      </View>

      <View style={styles.evidenceRow}>
        <Ionicons
          name={inspection.hasPhoto ? 'image' : 'image-outline'}
          size={17}
          color={inspection.hasPhoto ? '#087F68' : '#8290A2'}
        />
        <Text style={styles.evidenceText}>
          {inspection.hasPhoto
            ? inspection.photoIsDemo
              ? 'Evidencia: imagen Demo incluida'
              : 'Evidencia: foto adjunta a esta inspección'
            : 'Evidencia fotográfica: no se adjuntó imagen'}
        </Text>
      </View>

      <Text style={styles.detailsHeading}>Checklist · {inspection.items.length} puntos</Text>
      {inspection.items.map((item) => (
        <ChecklistDetail key={item.id} item={item} />
      ))}

      <Text style={styles.detailsHeading}>Plan de mantenimiento</Text>
      {inspection.maintenancePlans?.length ? (
        inspection.maintenancePlans.map((plan, index) => (
          <View key={`${plan.title}-${index}`} style={styles.planCard}>
            <View style={styles.planTitleRow}>
              <Text style={styles.planTitle}>{plan.title}</Text>
              <Text style={[styles.planUrgency, { color: urgencyColor(plan.urgency) }]}>
                {plan.urgency}
              </Text>
            </View>
            <Text style={styles.planDiagnosis}>{plan.diagnosis}</Text>
            {plan.steps.map((step, stepIndex) => (
              <Text key={`${stepIndex}-${step}`} style={styles.planStep}>
                {stepIndex + 1}. {step}
              </Text>
            ))}
            <Text style={styles.planPrevention}>Prevención: {plan.preventiveMeasure}</Text>
          </View>
        ))
      ) : (
        <Text style={styles.noPlan}>No se anexó un plan de mantenimiento.</Text>
      )}
    </View>
  );
}

function ChecklistDetail({ item }: { item: ChecklistItem }) {
  const colors = statusColors(item.status);

  return (
    <View style={styles.checklistItem}>
      <View style={styles.checklistTitleRow}>
        <Text style={styles.itemTitle}>{item.title}</Text>
        <View style={[styles.statusBadge, { backgroundColor: colors.background }]}>
          <Text style={[styles.statusText, { color: colors.foreground }]}>
            {statusLabel(item.status)}
          </Text>
        </View>
      </View>
      <Text style={styles.itemDescription}>{item.description}</Text>
      {item.status !== 'cumple' && (
        <Text style={styles.itemAction}>Acción sugerida: {item.correctiveAction}</Text>
      )}
    </View>
  );
}

function SummaryCount({
  value,
  label,
  tone,
}: {
  value: number;
  label: string;
  tone: 'safe' | 'medium' | 'critical' | 'pending';
}) {
  const colors = countColors(tone);
  return (
    <View style={[styles.summaryCount, { backgroundColor: colors.background }]}>
      <Text style={[styles.summaryValue, { color: colors.foreground }]}>{value}</Text>
      <Text style={[styles.summaryLabel, { color: colors.foreground }]}>{label}</Text>
    </View>
  );
}

function statusLabel(status: EvaluationStatus) {
  const labels: Record<EvaluationStatus, string> = {
    cumple: 'Seguro',
    observacion: 'Medio',
    critico: 'Crítico',
    sin_evaluar: 'Pendiente',
  };
  return labels[status];
}

function statusColors(status: EvaluationStatus) {
  if (status === 'cumple') return { foreground: '#087F68', background: '#E6F6F0' };
  if (status === 'observacion') return { foreground: '#A96A0A', background: '#FFF1D8' };
  if (status === 'critico') return { foreground: '#B63D38', background: '#FDEBE9' };
  return { foreground: '#687A87', background: '#EFF2F1' };
}

function countColors(tone: 'safe' | 'medium' | 'critical' | 'pending') {
  if (tone === 'safe') return { foreground: '#087F68', background: '#E6F6F0' };
  if (tone === 'medium') return { foreground: '#A96A0A', background: '#FFF1D8' };
  if (tone === 'critical') return { foreground: '#B63D38', background: '#FDEBE9' };
  return { foreground: '#687A87', background: '#EFF2F1' };
}

function riskColors(level: RiskAnalysis['level']) {
  if (level === 'ALTO') return { foreground: '#B63D38', background: '#FDEBE9' };
  if (level === 'MODERADO') return { foreground: '#A96A0A', background: '#FFF1D8' };
  return { foreground: '#087F68', background: '#E6F6F0' };
}

function urgencyColor(urgency: string) {
  if (urgency === 'INMEDIATA') return '#B63D38';
  if (urgency === 'ALTA') return '#A96A0A';
  if (urgency === 'MEDIA') return '#496A9B';
  return '#087F68';
}

const styles = StyleSheet.create({
  section: {
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  eyebrow: {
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
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  countBadge: {
    minWidth: 31,
    height: 31,
    borderRadius: 16,
    backgroundColor: '#E4F2EE',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 7,
  },
  countText: {
    color: '#087F68',
    fontSize: 13,
    fontWeight: '800',
  },
  clearButton: {
    minHeight: 34,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FDEBE9',
    borderRadius: 10,
    paddingHorizontal: 9,
    marginLeft: 8,
  },
  clearButtonText: {
    color: '#B63D38',
    fontSize: 10,
    fontWeight: '800',
    marginLeft: 4,
  },
  emptyState: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#E8EEEB',
    borderWidth: 1,
    borderRadius: 15,
    paddingHorizontal: 15,
  },
  emptyText: {
    color: '#718096',
    fontSize: 12,
    lineHeight: 18,
    flex: 1,
    marginLeft: 10,
  },
  inspectionCard: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E8EEEB',
    borderWidth: 1,
    borderRadius: 15,
    paddingHorizontal: 11,
    paddingVertical: 9,
    marginBottom: 9,
  },
  inspectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  expandButton: {
    flex: 1,
    minHeight: 57,
    flexDirection: 'row',
    alignItems: 'center',
  },
  inspectionIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#EAF7F3',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  inspectionSummary: {
    flex: 1,
    marginRight: 6,
  },
  categoryName: {
    color: '#173A38',
    fontSize: 12,
    fontWeight: '800',
  },
  dateText: {
    color: '#8290A2',
    fontSize: 9,
    marginTop: 3,
  },
  metadataText: {
    color: '#687A87',
    fontSize: 9,
    marginTop: 3,
  },
  scoreBadge: {
    minWidth: 49,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
    paddingVertical: 5,
  },
  scoreText: {
    fontSize: 12,
    fontWeight: '900',
  },
  levelText: {
    fontSize: 7,
    fontWeight: '900',
    marginTop: 2,
  },
  chevron: {
    marginLeft: 6,
  },
  deleteButton: {
    width: 36,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 3,
  },
  details: {
    borderTopColor: '#EDF1EF',
    borderTopWidth: 1,
    paddingTop: 13,
    paddingBottom: 4,
    marginTop: 5,
  },
  detailsHeading: {
    color: '#173A38',
    fontSize: 12,
    fontWeight: '800',
    marginBottom: 8,
  },
  countsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  summaryCount: {
    minWidth: '23%',
    flex: 1,
    alignItems: 'center',
    borderRadius: 9,
    paddingVertical: 8,
    marginRight: 5,
    marginBottom: 5,
  },
  summaryValue: {
    fontSize: 13,
    fontWeight: '900',
  },
  summaryLabel: {
    fontSize: 8,
    fontWeight: '700',
    marginTop: 2,
  },
  evidenceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F7F5',
    borderRadius: 9,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 14,
  },
  evidenceText: {
    color: '#4F6F68',
    fontSize: 10,
    fontWeight: '700',
    flex: 1,
    marginLeft: 7,
  },
  checklistItem: {
    borderTopColor: '#EDF1EF',
    borderTopWidth: 1,
    paddingVertical: 9,
  },
  checklistTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  itemTitle: {
    color: '#203F3C',
    fontSize: 10,
    fontWeight: '800',
    flex: 1,
    marginRight: 7,
  },
  statusBadge: {
    borderRadius: 7,
    paddingHorizontal: 7,
    paddingVertical: 4,
  },
  statusText: {
    fontSize: 8,
    fontWeight: '800',
  },
  itemDescription: {
    color: '#718096',
    fontSize: 9,
    lineHeight: 14,
    marginTop: 5,
  },
  itemAction: {
    color: '#A96A0A',
    fontSize: 9,
    lineHeight: 14,
    marginTop: 4,
  },
  planCard: {
    backgroundColor: '#F6FAF8',
    borderRadius: 10,
    padding: 10,
    marginBottom: 8,
  },
  planTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  planTitle: {
    color: '#203F3C',
    fontSize: 10,
    fontWeight: '800',
    flex: 1,
    marginRight: 7,
  },
  planUrgency: {
    fontSize: 8,
    fontWeight: '900',
  },
  planDiagnosis: {
    color: '#687A87',
    fontSize: 9,
    lineHeight: 14,
    marginTop: 5,
  },
  planStep: {
    color: '#687A87',
    fontSize: 9,
    lineHeight: 14,
    marginTop: 4,
  },
  planPrevention: {
    color: '#087F68',
    fontSize: 9,
    lineHeight: 14,
    fontWeight: '700',
    marginTop: 6,
  },
  noPlan: {
    color: '#8290A2',
    fontSize: 10,
    marginBottom: 8,
  },
});
````

## File: src/components/MaintenanceAdvisorCard.tsx
````typescript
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
````

## File: src/components/PhotoPickerCard.tsx
````typescript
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
````

## File: src/components/RiskMeter.tsx
````typescript
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { RiskAnalysis } from '../types';

interface RiskMeterProps {
  analysis: RiskAnalysis;
}

export default function RiskMeter({ analysis }: RiskMeterProps) {
  const colors = riskColors(analysis.level);
  const levelLabel = analysis.evaluatedCount === 0 ? 'SIN DATOS' : analysis.level;

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View>
          <Text style={styles.eyebrow}>INDICADOR EN TIEMPO REAL</Text>
          <Text style={styles.title}>Nivel de riesgo</Text>
        </View>
        <View style={[styles.levelBadge, { backgroundColor: colors.background }]}>
          <View style={[styles.dot, { backgroundColor: colors.foreground }]} />
          <Text style={[styles.levelText, { color: colors.foreground }]}>{levelLabel}</Text>
        </View>
      </View>

      <View style={styles.scoreRow}>
        <Text style={[styles.score, { color: colors.foreground }]}>{analysis.percentage}</Text>
        <Text style={styles.percent}>%</Text>
        <Text style={styles.scoreCaption}>riesgo estimado</Text>
      </View>

      <View
        accessibilityLabel={`Riesgo ${analysis.percentage} por ciento`}
        accessibilityRole="progressbar"
        accessibilityValue={{ min: 0, max: 100, now: analysis.percentage }}
        style={styles.track}
      >
        <View
          style={[
            styles.progress,
            { width: `${analysis.percentage}%`, backgroundColor: colors.foreground },
          ]}
        />
      </View>

      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Ionicons name="checkmark-circle" size={15} color="#159776" />
          <Text style={styles.statText}>{analysis.safeCount} seguros</Text>
        </View>
        <View style={styles.stat}>
          <Ionicons name="remove-circle" size={15} color="#D89120" />
          <Text style={styles.statText}>{analysis.observationCount} medios</Text>
        </View>
        <View style={styles.stat}>
          <Ionicons name="alert-circle" size={15} color="#D94D46" />
          <Text style={styles.statText}>{analysis.criticalCount} críticos</Text>
        </View>
      </View>
      <Text style={styles.evaluatedText}>
        {analysis.evaluatedCount} de {analysis.totalCount} puntos evaluados
      </Text>
    </View>
  );
}

function riskColors(level: RiskAnalysis['level']) {
  if (level === 'ALTO') return { foreground: '#D94D46', background: '#FDEBE9' };
  if (level === 'MODERADO') return { foreground: '#C17B12', background: '#FFF3DC' };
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
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  eyebrow: {
    color: '#8290A2',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },
  title: {
    color: '#173A38',
    fontSize: 16,
    fontWeight: '800',
    marginTop: 4,
  },
  levelBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 9,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  levelText: {
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.4,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginTop: 14,
  },
  score: {
    fontSize: 40,
    lineHeight: 44,
    fontWeight: '900',
    letterSpacing: -1,
  },
  percent: {
    color: '#173A38',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 4,
    marginLeft: 2,
  },
  scoreCaption: {
    color: '#8290A2',
    fontSize: 11,
    marginLeft: 8,
    marginBottom: 7,
  },
  track: {
    height: 8,
    backgroundColor: '#EDF2EF',
    borderRadius: 5,
    overflow: 'hidden',
    marginTop: 7,
  },
  progress: {
    height: '100%',
    borderRadius: 5,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    color: '#687A87',
    fontSize: 10,
    fontWeight: '600',
    marginLeft: 4,
  },
  evaluatedText: {
    color: '#9AA6A6',
    fontSize: 10,
    textAlign: 'right',
    marginTop: 11,
  },
});
````

## File: src/components/SafetyChecklist.tsx
````typescript
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { ChecklistItem, EvaluationStatus } from '../types';

interface SafetyChecklistProps {
  items: ChecklistItem[];
  onStatusChange: (itemId: string, status: EvaluationStatus) => void;
}

const options: { status: EvaluationStatus; label: string }[] = [
  { status: 'cumple', label: 'Seguro' },
  { status: 'observacion', label: 'Medio' },
  { status: 'critico', label: 'Crítico' },
];

export default function SafetyChecklist({ items, onStatusChange }: SafetyChecklistProps) {
  return (
    <View style={styles.card}>
      <View style={styles.headingRow}>
        <View>
          <Text style={styles.eyebrow}>02 · EVALUACIÓN</Text>
          <Text style={styles.title}>Lista de seguridad</Text>
        </View>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{items.length} puntos</Text>
        </View>
      </View>
      <Text style={styles.helper}>Selecciona el estado que mejor describe cada punto.</Text>

      {items.map((item, index) => (
        <View key={item.id} style={[styles.item, index === 0 && styles.firstItem]}>
          <View style={styles.itemTitleRow}>
            <View style={styles.itemNumber}>
              <Text style={styles.itemNumberText}>{String(index + 1).padStart(2, '0')}</Text>
            </View>
            <Text style={styles.itemTitle}>{item.title}</Text>
            {item.status !== 'sin_evaluar' && (
              <Ionicons
                name={item.status === 'cumple' ? 'checkmark-circle' : 'alert-circle'}
                size={18}
                color={item.status === 'cumple' ? '#1A9A75' : item.status === 'critico' ? '#D94D46' : '#D89120'}
              />
            )}
          </View>
          <Text style={styles.description}>{item.description}</Text>
          <View style={styles.statusOptions}>
            {options.map((option) => {
              const selected = item.status === option.status;
              const color = statusColor(option.status);
              return (
                <TouchableOpacity
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  key={option.status}
                  onPress={() => onStatusChange(item.id, option.status)}
                  style={[
                    styles.statusButton,
                    selected && { backgroundColor: color.background, borderColor: color.foreground },
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      selected && { color: color.foreground, fontWeight: '800' },
                    ]}
                  >
                    {option.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      ))}
    </View>
  );
}

function statusColor(status: EvaluationStatus) {
  if (status === 'cumple') return { foreground: '#087F68', background: '#E6F6F0' };
  if (status === 'observacion') return { foreground: '#A96A0A', background: '#FFF4DF' };
  return { foreground: '#B63D38', background: '#FDEBE9' };
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E7EEEB',
    borderWidth: 1,
    borderRadius: 19,
    paddingHorizontal: 15,
    paddingTop: 16,
    paddingBottom: 2,
    marginBottom: 16,
  },
  headingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  eyebrow: {
    color: '#07816A',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 5,
  },
  title: {
    color: '#173A38',
    fontSize: 18,
    fontWeight: '800',
  },
  countBadge: {
    backgroundColor: '#F0F5F3',
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 9,
  },
  countText: {
    color: '#687A87',
    fontSize: 10,
    fontWeight: '700',
  },
  helper: {
    color: '#8290A2',
    fontSize: 11,
    marginTop: 7,
    marginBottom: 3,
  },
  item: {
    borderTopColor: '#EDF1EF',
    borderTopWidth: 1,
    paddingTop: 14,
    paddingBottom: 13,
  },
  firstItem: {
    marginTop: 8,
  },
  itemTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemNumber: {
    width: 27,
    height: 27,
    borderRadius: 9,
    backgroundColor: '#EFF8F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 9,
  },
  itemNumberText: {
    color: '#087F68',
    fontSize: 9,
    fontWeight: '800',
  },
  itemTitle: {
    color: '#193D3A',
    fontSize: 13,
    fontWeight: '800',
    flex: 1,
  },
  description: {
    color: '#718096',
    fontSize: 11,
    lineHeight: 16,
    marginTop: 7,
    marginLeft: 36,
  },
  statusOptions: {
    flexDirection: 'row',
    marginTop: 10,
    marginLeft: 36,
  },
  statusButton: {
    minHeight: 32,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F7F9F8',
    borderColor: '#E9EFEC',
    borderWidth: 1,
    borderRadius: 9,
    marginRight: 6,
  },
  statusText: {
    color: '#718096',
    fontSize: 10,
    fontWeight: '600',
  },
});
````

## File: src/data/checklists.ts
````typescript
import type { Category, ChecklistItem } from '../types';

export type ChecklistDefinition = Omit<ChecklistItem, 'status'>;

export const categoryLabels: Record<Category, string> = {
  hogar: 'Hogar',
  educacion: 'Educación',
  taller: 'Taller',
  comunidad: 'Comunidad',
};

export const checklists: Record<Category, ChecklistDefinition[]> = {
  hogar: [
    {
      id: 'hogar-electricidad',
      title: 'Instalación eléctrica',
      description: 'Cables, tomas y enchufes se ven íntegros, sin chispas ni sobrecargas.',
      correctiveAction: 'Desconecta equipos dañados y solicita revisión de un electricista calificado.',
    },
    {
      id: 'hogar-gas',
      title: 'Cocina y conexiones de gas',
      description: 'La manguera y las conexiones están firmes, sin olor ni fugas perceptibles.',
      correctiveAction: 'Cierra la válvula, ventila sin accionar interruptores y contacta a un técnico.',
    },
    {
      id: 'hogar-salidas',
      title: 'Rutas de salida',
      description: 'Puertas, pasillos y escaleras permanecen libres y se pueden abrir fácilmente.',
      correctiveAction: 'Retira obstáculos y mantén una ruta de salida despejada y conocida por todos.',
    },
    {
      id: 'hogar-incendio',
      title: 'Prevención de incendios',
      description: 'Hay detector de humo funcional y los materiales combustibles están lejos del calor.',
      correctiveAction: 'Instala o prueba el detector y aleja telas, papel y líquidos inflamables.',
    },
    {
      id: 'hogar-caidas',
      title: 'Pisos y escaleras',
      description: 'Las superficies están secas, iluminadas y cuentan con pasamanos firme.',
      correctiveAction: 'Seca derrames, mejora la iluminación y repara o asegura el pasamanos.',
    },
    {
      id: 'hogar-botiquin',
      title: 'Botiquín y emergencias',
      description: 'El botiquín es accesible y los teléfonos de emergencia están visibles.',
      correctiveAction: 'Repón insumos vencidos y coloca los números de emergencia en un lugar visible.',
    },
  ],
  educacion: [
    {
      id: 'educacion-salidas',
      title: 'Salidas y evacuación',
      description: 'Puertas de salida y pasillos están señalizados y libres de obstáculos.',
      correctiveAction: 'Despeja las rutas, repón señales y comunica el punto de encuentro.',
    },
    {
      id: 'educacion-extintores',
      title: 'Extintores y alarmas',
      description: 'Los extintores son visibles, accesibles y las alarmas no están bloqueadas.',
      correctiveAction: 'Libera el acceso y solicita mantenimiento o recarga al responsable del centro.',
    },
    {
      id: 'educacion-mobiliario',
      title: 'Mobiliario del aula',
      description: 'Mesas, sillas y estantes están estables, sin bordes o piezas peligrosas.',
      correctiveAction: 'Retira muebles inestables del uso y repara o ancla estantes altos.',
    },
    {
      id: 'educacion-electricidad',
      title: 'Seguridad eléctrica',
      description: 'Cables y tomacorrientes no están expuestos ni sobrecargados.',
      correctiveAction: 'Desconecta la zona afectada y pide revisión al personal de mantenimiento.',
    },
    {
      id: 'educacion-patio',
      title: 'Patio y zonas de juego',
      description: 'El área está libre de objetos punzantes y los juegos no tienen daños visibles.',
      correctiveAction: 'Aísla el área y retira objetos; reporta juegos dañados para su reparación.',
    },
    {
      id: 'educacion-higiene',
      title: 'Higiene y primeros auxilios',
      description: 'Baños y lavamanos están utilizables y el botiquín está identificado y abastecido.',
      correctiveAction: 'Reporta fallas de agua o limpieza y repón el material de primeros auxilios.',
    },
  ],
  taller: [
    {
      id: 'taller-epp',
      title: 'Equipo de protección personal',
      description: 'El equipo disponible corresponde a la tarea y está en buen estado.',
      correctiveAction: 'Detén la tarea hasta disponer de protección adecuada, íntegra y bien ajustada.',
    },
    {
      id: 'taller-maquinas',
      title: 'Máquinas y resguardos',
      description: 'Las máquinas tienen guardas instaladas y no muestran daños evidentes.',
      correctiveAction: 'Apaga y etiqueta el equipo inseguro; solicita inspección antes de volver a usarlo.',
    },
    {
      id: 'taller-orden',
      title: 'Orden y circulación',
      description: 'Herramientas, materiales y cables no invaden las zonas de paso.',
      correctiveAction: 'Organiza herramientas y materiales en zonas designadas y despeja los pasillos.',
    },
    {
      id: 'taller-quimicos',
      title: 'Sustancias y ventilación',
      description: 'Los productos están rotulados, cerrados y se usan en un espacio ventilado.',
      correctiveAction: 'Aísla recipientes sin etiqueta y sigue la ficha de seguridad del producto.',
    },
    {
      id: 'taller-incendio',
      title: 'Riesgo de incendio',
      description: 'Materiales inflamables están lejos de chispas y el extintor es accesible.',
      correctiveAction: 'Retira combustibles de la zona caliente y despeja el acceso al extintor.',
    },
    {
      id: 'taller-energia',
      title: 'Bloqueo de energía',
      description: 'Hay un procedimiento visible para desconectar equipos antes de intervenirlos.',
      correctiveAction: 'Desenergiza y bloquea la máquina antes de limpiar, ajustar o reparar.',
    },
  ],
  comunidad: [
    {
      id: 'comunidad-vias',
      title: 'Vías y espacios comunes',
      description: 'Los caminos peatonales están despejados, iluminados y sin daños evidentes.',
      correctiveAction: 'Señaliza el tramo peligroso y reporta obstrucciones o daños al responsable local.',
    },
    {
      id: 'comunidad-alumbrado',
      title: 'Alumbrado y visibilidad',
      description: 'Los accesos y zonas de encuentro tienen iluminación funcional.',
      correctiveAction: 'Reporta luminarias apagadas y prioriza los cruces y rutas de evacuación.',
    },
    {
      id: 'comunidad-extintor',
      title: 'Equipos de emergencia',
      description: 'Los extintores o gabinetes están señalizados y no tienen el acceso bloqueado.',
      correctiveAction: 'Despeja el acceso y coordina la revisión periódica con el comité responsable.',
    },
    {
      id: 'comunidad-riesgos',
      title: 'Riesgos ambientales',
      description: 'No hay cables caídos, fugas, acumulación de agua u otros peligros sin señalizar.',
      correctiveAction: 'Mantén distancia, advierte a otras personas y comunica el riesgo a emergencias o servicios.',
    },
    {
      id: 'comunidad-reunion',
      title: 'Punto de encuentro',
      description: 'Existe un lugar seguro conocido para reunirse durante una emergencia.',
      correctiveAction: 'Acuerda un punto visible y seguro, y compártelo con vecinos y participantes.',
    },
    {
      id: 'comunidad-contactos',
      title: 'Comunicación y apoyo',
      description: 'Los contactos de emergencia y responsables comunitarios están actualizados.',
      correctiveAction: 'Actualiza la lista de contactos y define quién comunica alertas y solicita ayuda.',
    },
  ],
};
````

## File: .gitignore
````
# Learn more https://docs.github.com/en/get-started/getting-started-with-git/ignoring-files

# dependencies
node_modules/

# Expo
.expo/
dist/
web-build/
expo-env.d.ts

# Native
.kotlin/
*.orig.*
*.jks
*.p8
*.p12
*.key
*.mobileprovision

# Metro
.metro-health-check*

# debug
npm-debug.*
yarn-debug.*
yarn-error.*

# macOS
.DS_Store
*.pem

# local env files
.env*.local

# typescript
*.tsbuildinfo

# generated native folders
/ios
/android
````

## File: AGENTS.md
````markdown
This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md
````

## File: app.json
````json
{
  "expo": {
    "name": "RiesgoCero",
    "slug": "riesgocero",
    "version": "0.1.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "light",
    "plugins": [
      [
        "expo-image-picker",
        {
          "photosPermission": "RiesgoCero necesita acceso a tus fotos para adjuntar evidencia a una inspección.",
          "cameraPermission": "RiesgoCero necesita acceso a la cámara para fotografiar el espacio evaluado.",
          "microphonePermission": false
        }
      ],
      "expo-font"
    ],
    "ios": {
      "supportsTablet": true
    },
    "android": {
      "adaptiveIcon": {
        "backgroundColor": "#E6F4FE",
        "foregroundImage": "./assets/android-icon-foreground.png",
        "backgroundImage": "./assets/android-icon-background.png",
        "monochromeImage": "./assets/android-icon-monochrome.png"
      },
      "predictiveBackGestureEnabled": false
    },
    "web": {
      "favicon": "./assets/favicon.png"
    }
  }
}
````

## File: eslint.config.js
````javascript
// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*'],
  },
]);
````

## File: index.ts
````typescript
import { registerRootComponent } from 'expo';

import App from './App';

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(App);
````

## File: LICENSE
````
The MIT License (MIT)

Copyright (c) 2015-present 650 Industries, Inc. (aka Expo)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
````

## File: package.json
````json
{
  "name": "riesgocero",
  "version": "0.1.0",
  "main": "index.ts",
  "dependencies": {
    "@expo/vector-icons": "^15.0.2",
    "expo": "~58.1.3",
    "expo-font": "~58.0.12",
    "expo-image-picker": "~58.0.10",
    "react": "19.3.0",
    "react-native": "0.88.2",
    "react-native-safe-area-context": "~5.11.1"
  },
  "devDependencies": {
    "@types/react": "~19.3.0",
    "eslint": "^9.0.0",
    "eslint-config-expo": "~58.0.4",
    "typescript": "~6.0.3"
  },
  "scripts": {
    "start": "expo start",
    "android": "expo start --android",
    "ios": "expo start --ios",
    "web": "expo start --web",
    "lint": "expo lint"
  },
  "private": true
}
````

## File: tsconfig.json
````json
{
  "extends": "expo/tsconfig.base",
  "compilerOptions": {
    "strict": true
  }
}
````

## File: src/components/TechnicalSummary.tsx
````typescript
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { ChecklistItem, MaintenancePlan, RiskAnalysis } from '../types';

interface TechnicalSummaryProps {
  analysis: RiskAnalysis;
  items: ChecklistItem[];
  maintenancePlans: MaintenancePlan[];
  onSave: () => void;
  onReset: () => void;
}

export default function TechnicalSummary({
  analysis,
  items,
  maintenancePlans,
  onSave,
  onReset,
}: TechnicalSummaryProps) {
  const criticalItems = items.filter((item) => item.status === 'critico');
  const observationItems = items.filter((item) => item.status === 'observacion');
  const isEmpty = analysis.evaluatedCount === 0;

  return (
    <View style={styles.card}>
      <View style={styles.heading}>
        <View style={styles.headingIcon}>
          <Ionicons name="document-text-outline" size={19} color="#087F68" />
        </View>
        <View>
          <Text style={styles.eyebrow}>04 · RESULTADO</Text>
          <Text style={styles.title}>Resumen técnico</Text>
        </View>
      </View>

      <View style={[styles.diagnosis, { backgroundColor: diagnosisColors(analysis.level).background }]}>
        <Ionicons
          name={isEmpty ? 'information-circle-outline' : analysis.level === 'ALTO' ? 'warning-outline' : 'shield-checkmark-outline'}
          size={19}
          color={isEmpty ? '#718096' : diagnosisColors(analysis.level).foreground}
        />
        <Text style={[styles.diagnosisText, { color: isEmpty ? '#687A87' : diagnosisColors(analysis.level).foreground }]}>
          {diagnosis(analysis)}
        </Text>
      </View>

      <Text style={styles.actionsTitle}>Acciones correctivas priorizadas</Text>
      {isEmpty ? (
        <Text style={styles.noActions}>Evalúa los puntos para generar un diagnóstico y sus acciones.</Text>
      ) : criticalItems.length === 0 && observationItems.length === 0 ? (
        <View style={styles.clearState}>
          <Ionicons name="checkmark-circle-outline" size={18} color="#159776" />
          <Text style={styles.clearStateText}>Sin acciones pendientes. Mantén las buenas prácticas.</Text>
        </View>
      ) : (
        <View>
          {criticalItems.map((item) => (
            <ActionItem key={item.id} item={item} priority={1} />
          ))}
          {observationItems.map((item) => (
            <ActionItem key={item.id} item={item} priority={2} />
          ))}
        </View>
      )}

      {maintenancePlans.length > 0 && (
        <View style={styles.maintenanceSection}>
          <Text style={styles.actionsTitle}>Planes anexados del asesor</Text>
          {maintenancePlans.map((plan, index) => (
            <View key={`${plan.title}-${index}`} style={styles.maintenancePlan}>
              <View style={styles.maintenanceTitleRow}>
                <Text style={styles.maintenanceTitle}>{plan.title}</Text>
                <Text style={styles.maintenanceUrgency}>{plan.urgency}</Text>
              </View>
              <Text style={styles.maintenanceDiagnosis}>{plan.diagnosis}</Text>
              {plan.steps.map((step, stepIndex) => (
                <Text key={`${stepIndex}-${step}`} style={styles.maintenanceStep}>
                  {stepIndex + 1}. {step}
                </Text>
              ))}
              <Text style={styles.maintenancePreventive}>
                Prevención: {plan.preventiveMeasure}
              </Text>
            </View>
          ))}
        </View>
      )}

      <View style={styles.buttons}>
        <TouchableOpacity
          accessibilityRole="button"
          disabled={isEmpty}
          onPress={onSave}
          style={[styles.saveButton, isEmpty && styles.disabledButton]}
        >
          <Ionicons name="bookmark-outline" size={17} color="#FFFFFF" />
          <Text style={styles.saveButtonText}>Guardar en Historial</Text>
        </TouchableOpacity>
        <TouchableOpacity accessibilityRole="button" onPress={onReset} style={styles.resetButton}>
          <Ionicons name="refresh-outline" size={17} color="#62716F" />
          <Text style={styles.resetButtonText}>Reiniciar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function ActionItem({ item, priority }: { item: ChecklistItem; priority: 1 | 2 }) {
  const critical = priority === 1;
  return (
    <View style={styles.action}>
      <View style={[styles.priorityBadge, critical ? styles.priorityOne : styles.priorityTwo]}>
        <Text style={[styles.priorityText, critical ? styles.priorityOneText : styles.priorityTwoText]}>
          P{priority}
        </Text>
      </View>
      <View style={styles.actionCopy}>
        <Text style={styles.actionName}>{item.title}</Text>
        <Text style={styles.actionDescription}>{item.correctiveAction}</Text>
      </View>
    </View>
  );
}

function diagnosis(analysis: RiskAnalysis) {
  if (analysis.evaluatedCount === 0) {
    return 'Completa la lista para obtener una valoración automática del entorno.';
  }
  if (analysis.level === 'ALTO') {
    return `Riesgo alto (${analysis.percentage}%). Atiende de inmediato los puntos críticos y limita la exposición.`;
  }
  if (analysis.level === 'MODERADO') {
    return `Riesgo moderado (${analysis.percentage}%). Programa correcciones y verifica los puntos observados.`;
  }
  return `Riesgo bajo (${analysis.percentage}%). Mantén las medidas preventivas y corrige las observaciones identificadas.`;
}

function diagnosisColors(level: RiskAnalysis['level']) {
  if (level === 'ALTO') return { foreground: '#B63D38', background: '#FDEBE9' };
  if (level === 'MODERADO') return { foreground: '#A96A0A', background: '#FFF4DF' };
  return { foreground: '#087F68', background: '#E6F6F0' };
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E7EEEB',
    borderWidth: 1,
    borderRadius: 19,
    padding: 16,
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
  eyebrow: {
    color: '#07816A',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 4,
  },
  title: {
    color: '#173A38',
    fontSize: 17,
    fontWeight: '800',
  },
  diagnosis: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderRadius: 12,
    padding: 12,
    marginTop: 15,
  },
  diagnosisText: {
    flex: 1,
    fontSize: 11,
    lineHeight: 17,
    fontWeight: '600',
    marginLeft: 8,
  },
  actionsTitle: {
    color: '#173A38',
    fontSize: 12,
    fontWeight: '800',
    marginTop: 16,
    marginBottom: 9,
  },
  noActions: {
    color: '#8290A2',
    fontSize: 11,
    lineHeight: 17,
    paddingBottom: 5,
  },
  clearState: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 5,
  },
  clearStateText: {
    color: '#5D756D',
    fontSize: 11,
    flex: 1,
    lineHeight: 16,
    marginLeft: 7,
  },
  maintenanceSection: {
    borderTopColor: '#EDF1EF',
    borderTopWidth: 1,
    marginTop: 13,
  },
  maintenancePlan: {
    backgroundColor: '#F6FAF8',
    borderRadius: 11,
    padding: 11,
    marginBottom: 8,
  },
  maintenanceTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  maintenanceTitle: {
    flex: 1,
    color: '#203F3C',
    fontSize: 11,
    fontWeight: '800',
    marginRight: 7,
  },
  maintenanceUrgency: {
    color: '#A96A0A',
    fontSize: 8,
    fontWeight: '900',
  },
  maintenanceDiagnosis: {
    color: '#687A87',
    fontSize: 10,
    lineHeight: 15,
    marginTop: 6,
  },
  maintenanceStep: {
    color: '#687A87',
    fontSize: 10,
    lineHeight: 15,
    marginTop: 5,
  },
  maintenancePreventive: {
    color: '#087F68',
    fontSize: 10,
    lineHeight: 15,
    fontWeight: '700',
    marginTop: 7,
  },
  action: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderTopColor: '#EDF1EF',
    borderTopWidth: 1,
    paddingTop: 11,
    paddingBottom: 3,
  },
  priorityBadge: {
    minWidth: 28,
    height: 24,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 9,
  },
  priorityOne: {
    backgroundColor: '#FDEBE9',
  },
  priorityTwo: {
    backgroundColor: '#FFF4DF',
  },
  priorityText: {
    fontSize: 9,
    fontWeight: '900',
  },
  priorityOneText: {
    color: '#B63D38',
  },
  priorityTwoText: {
    color: '#A96A0A',
  },
  actionCopy: {
    flex: 1,
  },
  actionName: {
    color: '#203F3C',
    fontSize: 11,
    fontWeight: '800',
  },
  actionDescription: {
    color: '#718096',
    fontSize: 10,
    lineHeight: 15,
    marginTop: 3,
  },
  buttons: {
    flexDirection: 'row',
    marginTop: 15,
  },
  saveButton: {
    flex: 1,
    minHeight: 45,
    backgroundColor: '#087F68',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginRight: 8,
  },
  disabledButton: {
    backgroundColor: '#9FBAB3',
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
    marginLeft: 6,
  },
  resetButton: {
    minHeight: 45,
    paddingHorizontal: 13,
    backgroundColor: '#F2F5F4',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  resetButtonText: {
    color: '#62716F',
    fontSize: 11,
    fontWeight: '700',
    marginLeft: 5,
  },
});
````

## File: src/utils/maintenanceAdvisor.ts
````typescript
import type { Category, MaintenancePlan, MaintenanceUrgency } from '../types';

interface GenerateMaintenancePlanInput {
  category: Category;
  description: string;
  hasPhoto: boolean;
}

interface RiskGroup {
  name: string;
  keywords: string[];
  urgency: MaintenanceUrgency;
  diagnosis: string;
  steps: string[];
  preventiveMeasure: string;
}

const riskGroups: RiskGroup[] = [
  {
    name: 'electricidad',
    keywords: [
      'electric*',
      'cable*',
      'chispa*',
      'enchufe*',
      'tomacorriente*',
      'extension*',
      'regleta*',
      'multitoma*',
      'corriente',
      'cortocircuit*',
      'sobrecarg*',
      'breaker*',
      'fusible*',
      'toma de corriente',
    ],
    urgency: 'INMEDIATA',
    diagnosis: 'El texto menciona cables, conexiones, extensiones u otros elementos eléctricos que conviene revisar.',
    steps: [
      'Mantén a las personas alejadas; no toques cables expuestos, enchufes dañados ni superficies mojadas.',
      'Deja de usar el elemento afectado; corta la energía desde el interruptor solo si es seguro hacerlo.',
      'Solicita revisión de un electricista calificado antes de reconectar o reutilizar el equipo.',
    ],
    preventiveMeasure: 'Evita sobrecargar tomas y extensiones; reemplaza cables deteriorados con ayuda calificada.',
  },
  {
    name: 'agua y humedad',
    keywords: [
      'agua*',
      'humed*',
      'fuga*',
      'filtr*',
      'tuber*',
      'tubo*',
      'gotera*',
      'goteo*',
      'charco*',
      'inund*',
      'moho*',
      'derrame*',
    ],
    urgency: 'ALTA',
    diagnosis: 'La descripción apunta a agua, humedad o una posible fuga que puede dañar el espacio y generar otros riesgos.',
    steps: [
      'Señaliza el área mojada y evita el contacto con tomas, cables o equipos eléctricos.',
      'Si no hay riesgo, cierra la llave de paso y protege los objetos que puedan dañarse.',
      'Localiza el origen y coordina la reparación; seca y vuelve a revisar el área.',
    ],
    preventiveMeasure: 'Inspecciona tuberías, techos y sellos; atiende las filtraciones al primer indicio.',
  },
  {
    name: 'caídas y circulación',
    keywords: [
      'caida*',
      'resbal*',
      'piso*',
      'suelo*',
      'escalera*',
      'escalon*',
      'pasamanos*',
      'tropiez*',
      'alfombra*',
      'desnivel*',
      'pasillo*',
    ],
    urgency: 'ALTA',
    diagnosis: 'El texto señala una posible condición insegura en pisos, escaleras o zonas de circulación.',
    steps: [
      'Advierte a otras personas y restringe temporalmente el paso por el tramo peligroso.',
      'Retira obstáculos o seca derrames si es seguro; mejora la iluminación del recorrido.',
      'Repara superficies sueltas y asegura pasamanos antes de habilitar el paso normalmente.',
    ],
    preventiveMeasure: 'Mantén las rutas despejadas y verifica regularmente pisos, escaleras y pasamanos.',
  },
  {
    name: 'incendio',
    keywords: [
      'fuego*',
      'humo*',
      'llama*',
      'incend*',
      'extintor*',
      'inflam*',
      'quemad*',
      'ceniza*',
    ],
    urgency: 'INMEDIATA',
    diagnosis: 'La descripción menciona fuego, humo o elementos relacionados con la prevención de incendios.',
    steps: [
      'Si hay fuego o humo activo, aléjate, alerta a las personas cercanas y contacta a emergencias.',
      'No manipules equipos calientes ni intentes controlar un incendio si no tienes capacitación.',
      'Una vez que no haya peligro inmediato, solicita la revisión de extintores y fuentes de calor.',
    ],
    preventiveMeasure: 'Mantén despejadas las salidas y revisa alarmas, extintores y almacenamiento de materiales combustibles.',
  },
  {
    name: 'gas',
    keywords: [
      'gas',
      'cilindro*',
      'bombona*',
      'regulador*',
      'hornilla*',
      'quemador*',
      'gasolina*',
      'fuga de gas',
      'olor a gas',
      'escape de gas',
      'tanque de gas',
    ],
    urgency: 'ALTA',
    diagnosis: 'El texto menciona gas, cilindros o conexiones que requieren una comprobación cuidadosa.',
    steps: [
      'Si percibes olor a gas, no enciendas llamas ni interruptores; aléjate y ventila solo si puedes hacerlo sin riesgo.',
      'Cierra la válvula únicamente si es accesible y seguro; contacta al proveedor o a personal autorizado.',
      'No reutilices el equipo hasta que se compruebe y repare la conexión.',
    ],
    preventiveMeasure: 'Revisa mangueras, válvulas y reguladores periódicamente con personal autorizado y mantén ventilada la zona.',
  },
  {
    name: 'ventilación',
    keywords: [
      'ventilacion*',
      'ventilador*',
      'extractor*',
      'monoxido*',
      'viciado*',
      'encerrad*',
      'sin aire',
      'poco aire',
    ],
    urgency: 'ALTA',
    diagnosis: 'La descripción sugiere que la renovación del aire o el sistema de ventilación podría ser insuficiente.',
    steps: [
      'Aléjate de humo o vapores y ventila el espacio solo si hacerlo es seguro.',
      'Revisa visualmente que rejillas y extractores no estén obstruidos; no desmontes equipos energizados.',
      'Si hay mareo, dolor de cabeza o dificultad para respirar, sal del lugar y busca ayuda de emergencia.',
    ],
    preventiveMeasure: 'Limpia rejillas y filtros según indicaciones del fabricante y conserva entradas de aire despejadas.',
  },
  {
    name: 'máquinas y herramientas',
    keywords: [
      'maquina*',
      'maquinaria',
      'herramienta*',
      'guarda*',
      'resguardo*',
      'taladro*',
      'sierra*',
      'prensa*',
      'cortadora*',
      'vibracion*',
      'motor*',
      'equipo industrial',
    ],
    urgency: 'ALTA',
    diagnosis: 'La descripción apunta a una máquina, herramienta o resguardo que requiere una revisión.',
    steps: [
      'Detén el uso y señaliza el equipo hasta confirmar que puede operarse de forma segura.',
      'Desconecta y bloquea la energía antes de inspeccionar, siguiendo el procedimiento del lugar.',
      'Solicita la reparación a una persona competente y comprueba los resguardos antes de reiniciar.',
    ],
    preventiveMeasure: 'Realiza una inspección visual antes de cada uso y cumple el calendario de mantenimiento preventivo.',
  },
  {
    name: 'orden y limpieza',
    keywords: [
      'orden',
      'desorden*',
      'obstaculo*',
      'estorbo*',
      'caja*',
      'tirad*',
      'regad*',
      'basura*',
      'acumulacion*',
      'despejad*',
      'despejar*',
    ],
    urgency: 'MEDIA',
    diagnosis: 'El texto sugiere que el orden o la limpieza podrían estar afectando el uso seguro del espacio.',
    steps: [
      'Delimita cualquier obstrucción que pueda provocar tropiezos o impedir una salida.',
      'Guarda herramientas y materiales en lugares estables; retira residuos usando protección adecuada.',
      'Verifica que los pasillos, accesos y equipos de emergencia queden libres.',
    ],
    preventiveMeasure: 'Asigna lugares de almacenamiento y realiza una revisión breve de orden al terminar cada actividad.',
  },
  {
    name: 'iluminación',
    keywords: [
      'iluminacion*',
      'luz',
      'luces',
      'lampara*',
      'foco*',
      'oscuro*',
      'sombra*',
      'luminaria*',
      'alumbrado*',
      'bombillo*',
    ],
    urgency: 'MEDIA',
    diagnosis: 'La descripción indica que la iluminación podría dificultar el uso seguro o la visibilidad del área.',
    steps: [
      'Evita tareas de precisión y advierte a otras personas mientras el área tenga poca visibilidad.',
      'Revisa desde una posición segura si una lámpara está apagada, obstruida o dañada.',
      'Solicita el cambio o mantenimiento; no intervengas luminarias energizadas.',
    ],
    preventiveMeasure: 'Incluye luminarias y alumbrado exterior en las revisiones periódicas del espacio.',
  },
  {
    name: 'señalización',
    keywords: [
      'senal*',
      'letrero*',
      'cartel*',
      'senaletica*',
      'salida*',
      'evacuacion*',
      'aviso*',
      'marcacion*',
    ],
    urgency: 'MEDIA',
    diagnosis: 'El texto menciona señalización, avisos o rutas que podrían no ser visibles o suficientes.',
    steps: [
      'Identifica la información necesaria para reconocer peligros, salidas y equipos de emergencia.',
      'Coloca una señal provisional clara si falta una indicación importante.',
      'Solicita señalización durable, visible y adecuada para las condiciones del lugar.',
    ],
    preventiveMeasure: 'Comprueba que señales y rutas se vean con claridad y no queden ocultas por objetos o mobiliario.',
  },
];

const categoryPlans: Record<Category, Omit<MaintenancePlan, 'diagnosis'> & { diagnosis: string }> = {
  hogar: {
    title: 'Mantenimiento preventivo del hogar',
    urgency: 'PREVENTIVA',
    diagnosis: 'Se propone una revisión preventiva básica de las áreas comunes del hogar.',
    steps: [
      'Observa conexiones, pisos, salidas y equipos desde una distancia segura.',
      'Señaliza y contiene de forma temporal cualquier condición que pueda empeorar.',
      'Anota el hallazgo y consulta a personal calificado si requiere reparación.',
    ],
    preventiveMeasure: 'Programa revisiones periódicas y mantén rutas de salida y contactos de emergencia accesibles.',
  },
  educacion: {
    title: 'Mantenimiento preventivo educativo',
    urgency: 'PREVENTIVA',
    diagnosis: 'Se propone revisar preventivamente aulas, patios y espacios comunes.',
    steps: [
      'Observa salidas, mobiliario, patios y equipos antes de iniciar las actividades.',
      'Delimita y comunica cualquier área que no deba usarse hasta revisarla.',
      'Registra el hallazgo y coordina su atención con la persona responsable del centro.',
    ],
    preventiveMeasure: 'Usa una lista periódica de revisión y comunica rutas de evacuación y puntos de encuentro.',
  },
  taller: {
    title: 'Mantenimiento preventivo del taller',
    urgency: 'PREVENTIVA',
    diagnosis: 'Se recomienda una inspección preventiva del taller y de sus equipos.',
    steps: [
      'Revisa visualmente el orden, las herramientas y los equipos antes de usarlos.',
      'Retira del servicio y señaliza cualquier elemento dañado o con protección faltante.',
      'Registra el hallazgo y solicita mantenimiento a una persona competente.',
    ],
    preventiveMeasure: 'Realiza inspecciones antes del uso y conserva las instrucciones de mantenimiento visibles.',
  },
  comunidad: {
    title: 'Mantenimiento preventivo comunitario',
    urgency: 'PREVENTIVA',
    diagnosis: 'Se recomienda una revisión preventiva de las áreas compartidas y sus accesos.',
    steps: [
      'Observa accesos, rutas peatonales, iluminación y puntos de encuentro.',
      'Señaliza temporalmente peligros y comunícalos al responsable o comité local.',
      'Registra lo observado y coordina el seguimiento hasta su corrección.',
    ],
    preventiveMeasure: 'Acuerda revisiones comunitarias periódicas y mantén actualizados los contactos de emergencia.',
  },
};

const locationLabels: Record<Category, string> = {
  hogar: 'el hogar',
  educacion: 'el entorno educativo',
  taller: 'el taller',
  comunidad: 'el espacio comunitario',
};

const stopWords = new Set([
  'a', 'al', 'algo', 'algun', 'alguna', 'algunos', 'algunas', 'como', 'con', 'cual',
  'de', 'del', 'desde', 'el', 'ella', 'en', 'es', 'esta', 'este', 'esto', 'hay',
  'la', 'las', 'lo', 'los', 'me', 'mi', 'muy', 'no', 'o', 'para', 'pero', 'por',
  'que', 'se', 'si', 'sin', 'sobre', 'su', 'sus', 'un', 'una', 'unas', 'uno', 'unos',
  'y', 'ya', 'ayuda', 'ayudame', 'atencion', 'general', 'inspeccion', 'mantenimiento',
  'necesito', 'problema', 'revisar', 'revision', 'riesgo', 'seguridad', 'tengo',
]);

const generalWords = new Set([
  'aula', 'bien', 'casa', 'colegio', 'comunidad', 'escuela', 'general', 'hogar',
  'lugar', 'normal', 'nada', 'ok', 'revisar', 'revision', 'taller', 'todo', 'vivienda',
]);

const urgencyRank: Record<MaintenanceUrgency, number> = {
  PREVENTIVA: 0,
  MEDIA: 1,
  ALTA: 2,
  INMEDIATA: 3,
};

export function generateMaintenancePlan({
  category,
  description,
  hasPhoto,
}: GenerateMaintenancePlanInput): MaintenancePlan {
  const normalizedDescription = normalize(description);
  const relevantWords = extractRelevantWords(normalizedDescription);
  const isGeneralDescription =
    relevantWords.length === 0 || relevantWords.every((word) => generalWords.has(word));
  const matchedGroups = isGeneralDescription
    ? []
    : riskGroups.filter((group) =>
        group.keywords.some((keyword) =>
          matchesKeyword(keyword, normalizedDescription, relevantWords),
        ),
      );

  const plan = matchedGroups.length > 0
    ? combineRiskGroups(matchedGroups, normalizedDescription)
    : isGeneralDescription
      ? categoryPlans[category]
      : createContextualPlan(category, description, relevantWords);

  const evidenceNote = hasPhoto
    ? ' La foto queda como evidencia de referencia; el diagnóstico se genera localmente a partir del texto.'
    : ' No hay foto adjunta; el plan se basa únicamente en la descripción.';

  return {
    ...plan,
    diagnosis: `${plan.diagnosis}${evidenceNote}`,
    steps: [...plan.steps],
  };
}

function combineRiskGroups(groups: RiskGroup[], normalizedDescription: string): MaintenancePlan {
  const titles = groups.map((group) => group.name);
  const title =
    groups.length === 1
      ? groups[0].name.charAt(0).toUpperCase() + groups[0].name.slice(1)
      : `Plan combinado: ${titles.slice(0, 2).join(' + ')}${titles.length > 2 ? ` + ${titles.length - 2} más` : ''}`;
  const gasEmergencyPattern = /(?:olor(?: fuerte)? a gas|huele a gas|fuga de gas|escape de gas)/;
  const urgency = gasEmergencyPattern.test(normalizedDescription)
    ? 'INMEDIATA'
    : groups.reduce(
        (highest, group) =>
          urgencyRank[group.urgency] > urgencyRank[highest] ? group.urgency : highest,
        'PREVENTIVA' as MaintenanceUrgency,
      );

  return {
    title,
    urgency,
    diagnosis: groups.map((group) => group.diagnosis).join(' '),
    steps: unique(groups.flatMap((group) => group.steps)),
    preventiveMeasure: unique(groups.map((group) => group.preventiveMeasure)).join(' '),
  };
}

function createContextualPlan(
  category: Category,
  description: string,
  relevantWords: string[],
): MaintenancePlan {
  const excerpt = description
    .trim()
    .replace(/[!?.,;:]{2,}/g, ' ')
    .replace(/\s+/g, ' ')
    .slice(0, 120);
  const terms = relevantWords.slice(0, 5).join(', ');

  return {
    title: `Revisión general para ${locationLabels[category]}`,
    urgency: 'MEDIA',
    diagnosis: `Sobre lo descrito («${excerpt}»),${terms ? ` presta atención a ${terms} y cómo afectan el uso del espacio.` : ' revisa con cuidado el área y su uso.'} Empieza con una comprobación visual segura en ${locationLabels[category]}.`,
    steps: [
      'Observa el área y los elementos mencionados desde una distancia segura; no desmontes ni manipules fuentes de energía.',
      'Si notas una condición inestable o que pueda empeorar, limita el acceso y comunícalo a las personas responsables.',
      'Registra cuándo y dónde ocurre; pide una revisión profesional si persiste, empeora o requiere reparación.',
    ],
    preventiveMeasure: categoryPlans[category].preventiveMeasure,
  };
}

function extractRelevantWords(normalizedText: string) {
  return normalizedText
    .split(' ')
    .filter((word) => word.length > 1 && !stopWords.has(word));
}

function matchesKeyword(keyword: string, normalizedText: string, relevantWords: string[]) {
  const isPrefix = keyword.endsWith('*');
  const normalizedKeyword = normalize(isPrefix ? keyword.slice(0, -1) : keyword);
  if (normalizedKeyword.includes(' ')) {
    return ` ${normalizedText} `.includes(` ${normalizedKeyword} `);
  }

  if (isPrefix) {
    return relevantWords.some((word) => word.startsWith(normalizedKeyword));
  }

  return relevantWords.includes(normalizedKeyword);
}

function unique(values: string[]) {
  const seen = new Set<string>();
  return values.filter((value) => {
    const key = normalize(value);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
````

## File: src/types/index.ts
````typescript
export type Category = 'hogar' | 'educacion' | 'taller' | 'comunidad';

export type EvaluationStatus = 'cumple' | 'observacion' | 'critico' | 'sin_evaluar';

export type RiskLevel = 'BAJO' | 'MODERADO' | 'ALTO';

export type MaintenanceUrgency = 'INMEDIATA' | 'ALTA' | 'MEDIA' | 'PREVENTIVA';

export interface MaintenancePlan {
  title: string;
  urgency: MaintenanceUrgency;
  diagnosis: string;
  steps: string[];
  preventiveMeasure: string;
}

export interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  correctiveAction: string;
  status: EvaluationStatus;
}

export interface RiskAnalysis {
  percentage: number;
  level: RiskLevel;
  evaluatedCount: number;
  totalCount: number;
  criticalCount: number;
  observationCount: number;
  safeCount: number;
}

export interface SavedInspection {
  id: string;
  category: Category;
  createdAt: string;
  localDateTime: string;
  analysis: RiskAnalysis;
  items: ChecklistItem[];
  hasPhoto: boolean;
  photoIsDemo: boolean;
  photoUri?: string;
  maintenancePlans?: MaintenancePlan[];
}
````

## File: App.tsx
````typescript
import { useMemo, useState } from 'react';
import { Alert, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import InspectionHistory from './src/components/InspectionHistory';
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

    const savedAt = new Date();
    const inspection: SavedInspection = {
      id: `${savedAt.getTime()}-${history.length}`,
      category,
      createdAt: savedAt.toISOString(),
      localDateTime: savedAt.toLocaleString('es-EC', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      analysis,
      items: items.map((item) => ({ ...item })),
      hasPhoto: photo !== null,
      photoIsDemo: photo?.isDemo ?? false,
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

        <InspectionHistory
          inspections={history}
          onClearHistory={() => setHistory([])}
          onDeleteInspection={(id) =>
            setHistory((current) => current.filter((inspection) => inspection.id !== id))
          }
        />
        <Text style={styles.footer}>RiesgoCero · Prevención para todos</Text>
      </ScrollView>
    </SafeAreaView>
  );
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
  footer: {
    color: '#94A09F',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 24,
  },
});
````

## File: README.md
````markdown
# RiesgoCero · MVP Pre-v1.0.0

Aplicación móvil de evaluación preventiva de riesgos para el hogar, espacios educativos, talleres y espacios comunitarios. Está construida con React Native y Expo Go, con una experiencia pensada para teléfonos y uso offline-first.

## Equipo

- **André Loja** — desarrollo y coordinación del proyecto.
- **[Nombre de la compañera]** — investigación, diseño y validación comunitaria.

> Reemplazar el texto entre corchetes por el nombre de la compañera antes de publicar.

## Problemática social

Los incidentes cotidianos en viviendas, centros educativos, talleres y espacios comunitarios pueden prevenirse si las personas identifican peligros a tiempo y saben qué acción tomar. Sin embargo, las inspecciones suelen depender de conocimientos técnicos, formatos difíciles de usar o conectividad que no siempre está disponible. RiesgoCero propone una guía móvil sencilla para observar condiciones inseguras, priorizar correcciones y facilitar conversaciones de prevención.

## Funcionalidades completadas en el MVP

- Selector de cuatro entornos: hogar, educación, taller y comunidad.
- Seis puntos evaluativos prácticos por entorno, con descripción y acción correctiva.
- Evaluación interactiva por punto: **Seguro**, **Medio** u **Crítico**.
- Medidor de riesgo reactivo que asigna 0 puntos a Seguro, 40 a Medio y 100 a Crítico, y muestra conteos y porcentaje de los puntos evaluados.
- Diagnóstico automático con niveles **BAJO**, **MODERADO** y **ALTO**.
- Lista de acciones priorizada: P1 para puntos críticos y P2 para observaciones.
- Evidencia opcional mediante cámara, galería o imagen Demo incluida en el paquete.
- Asesor de mantenimiento offline: normaliza descripciones libres, reconoce grupos de riesgos y combina recomendaciones sin duplicados; genera diagnósticos contextuales para textos no reconocidos y permite anexar los planes al resumen técnico.
- Historial interactivo de sesión con fecha y hora local, entorno, riesgo, resumen del checklist, evidencia y planes anexados; permite expandir detalles y eliminar registros individualmente o limpiar la sesión con confirmación.
- Reinicio de una evaluación sin perder las inspecciones guardadas en el historial de sesión.
- Interfaz en español y diseñada con `StyleSheet`, `react-native-safe-area-context`, `expo-image-picker` y `@expo/vector-icons`.
- Sin servicios remotos ni cuenta obligatoria: la evaluación funciona sin conexión.

El asesor reconoce palabras clave de la descripción y usa una guía preventiva por categoría cuando no hay detalles suficientes. La foto se conserva como evidencia visual, pero no se interpreta automáticamente.

### Cálculo del medidor

El porcentaje se calcula como la suma de puntos de riesgo dividida por la cantidad de ítems evaluados, redondeada al entero más cercano. Los ítems aún sin evaluar no se cuentan en el denominador. Los rangos son:

- **BAJO:** 0–30%
- **MODERADO:** 31–60%
- **ALTO:** 61–100%

El diagnóstico es orientativo y no reemplaza una inspección profesional ni los protocolos locales de emergencia.

## Requisitos

- Node.js compatible con el SDK de Expo del proyecto.
- Expo Go compatible con Expo SDK 58 para abrirlo en un dispositivo.

## Ejecutar en desarrollo

```bash
npm install
npx expo start
```

Escanea el código QR con Expo Go. Las opciones de cámara y galería requieren conceder permisos al sistema; el botón Demo no necesita conectividad ni permisos.

## Hoja de ruta hacia v1.0.0

- **Persistencia local:** conservar historial y borradores después de cerrar la aplicación, con gestión de datos y privacidad clara.
- **Inspecciones completas:** añadir identificación del lugar, notas, más de una foto y edición de registros.
- **Accesibilidad y validación:** probar contraste, lectores de pantalla, tamaños de texto y comprensión de los criterios con usuarios de los cuatro entornos.
- **Contenido revisado:** validar las listas y recomendaciones con profesionales de seguridad y protocolos locales.
- **Reportes:** generar una ficha compartible o exportable de hallazgos y acciones.
- **Calidad y publicación:** pruebas de componentes y flujos, revisión en dispositivos iOS y Android, y configuración de builds de producción.
````
