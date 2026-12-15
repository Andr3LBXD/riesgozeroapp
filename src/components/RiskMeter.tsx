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
