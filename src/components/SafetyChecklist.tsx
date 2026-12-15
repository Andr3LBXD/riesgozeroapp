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
