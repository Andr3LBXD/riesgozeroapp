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
