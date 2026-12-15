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
