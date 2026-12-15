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
