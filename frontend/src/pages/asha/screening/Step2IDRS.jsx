import { useState, useEffect } from 'react'
import { useToast } from '../../../context/ToastContext'
import { submitIdrs } from '../../../api/sessions'
import Button from '../../../components/ui/Button'

const FIELDS = [
  {
    key: 'physical_activity_score',
    label: 'Physical Activity Score',
    min: 0, max: 30, step: 10,
    hint: '0 = very active, 30 = sedentary',
    autoHint: null, // always manual — no stored field
  },
  {
    key: 'waist_score',
    label: 'Waist Score',
    min: 0, max: 20, step: 10,
    hint: '0 = normal, 20 = obese',
    autoHint: 'Auto-computed from waist measurement',
  },
  {
    key: 'family_history_score',
    label: 'Family History Score',
    min: 0, max: 10, step: 5,
    hint: '0 = no history, 10 = both parents affected',
    autoHint: 'Auto-filled from patient record',
  },
  {
    key: 'age_score',
    label: 'Age Score',
    min: 0, max: 40, step: 20,
    hint: '0 = <35 yrs,  20 = 35–49 yrs,  40 = ≥50 yrs',
    autoHint: 'Auto-filled from patient age',
  },
]

// IDRS standard scoring from clinical values
function computeInitialScores(patient) {
  const defaults = { physical_activity_score: 0, waist_score: 0, family_history_score: 0, age_score: 0 }
  if (!patient) return { scores: defaults, autofilled: [] }

  const autofilled = []
  const scores = { ...defaults }

  // Age score: 0 (<35), 20 (35-49), 40 (≥50)
  if (patient.age != null) {
    scores.age_score = patient.age >= 50 ? 40 : patient.age >= 35 ? 20 : 0
    autofilled.push('age_score')
  }

  // Waist score — IDRS thresholds differ by sex
  // Men:   <85 cm=0, 85-89=10, ≥90=20
  // Women: <80 cm=0, 80-84=10, ≥85=20
  // Default to female thresholds if sex unknown
  if (patient.waist_cm != null) {
    const w = patient.waist_cm
    const sex = (patient.sex || 'F').toUpperCase()
    if (sex === 'M') {
      scores.waist_score = w >= 90 ? 20 : w >= 85 ? 10 : 0
    } else {
      scores.waist_score = w >= 85 ? 20 : w >= 80 ? 10 : 0
    }
    autofilled.push('waist_score')
  }

  // Family history: boolean flag → 0 or 10
  if (patient.family_history_flag != null) {
    scores.family_history_score = patient.family_history_flag ? 10 : 0
    autofilled.push('family_history_score')
  }

  return { scores, autofilled }
}

export default function Step2IDRS({ sessionId, patient, intakeFlags, onNext }) {
  const { toast } = useToast()

  const [scores, setScores] = useState(() => computeInitialScores(patient).scores)
  const [autofilled, setAutofilled] = useState(() => computeInitialScores(patient).autofilled)
  const [loading, setLoading] = useState(false)

  // Re-compute when patient data arrives (if it loads after render)
  useEffect(() => {
    if (patient) {
      const { scores: s, autofilled: af } = computeInitialScores(patient)
      setScores(s)
      setAutofilled(af)
    }
  }, [patient?.patient_id])

  const total = Object.values(scores).reduce((a, b) => a + Number(b), 0)
  const totalMax = 100
  const riskLabel =
    total >= 60 ? { label: 'High Risk', color: 'text-red-600' } :
    total >= 30 ? { label: 'Medium Risk', color: 'text-amber-600' } :
    { label: 'Low Risk', color: 'text-green-600' }

  const handleSubmit = async () => {
    setLoading(true)
    try {
      // symptom_score_pct is 0-100 from intake questionnaire; backend expects 0-1
      const symptomScore = intakeFlags?.symptom_score_pct != null
        ? Math.round((intakeFlags.symptom_score_pct / 100) * 100) / 100
        : undefined

      await submitIdrs(sessionId, {
        age_score: scores.age_score,
        waist_score: scores.waist_score,
        activity_score: scores.physical_activity_score,
        family_history_score: scores.family_history_score,
        idrs_total: total,
        ...(symptomScore != null && { symptom_score: symptomScore }),
        ...(intakeFlags && { symptom_answers: intakeFlags }),
      })
      toast('IDRS submitted!', 'success')
      onNext({ idrsTotal: total })
    } catch (err) {
      toast(
        err.response?.data?.error || err.response?.data?.detail || 'Failed to submit IDRS',
        'error'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-hud-ink">IDRS Questionnaire</h2>
        <p className="text-hud-ink3 text-sm mt-1">
          Indian Diabetes Risk Score — sliders marked <span className="text-nova font-semibold">AUTO</span> are
          pre-filled from the patient's profile. Adjust if the ASHA worker has updated measurements.
        </p>
      </div>

      {/* Symptom score carried from intake */}
      {intakeFlags?.symptom_score_pct != null && (
        <div className={`rounded-none border px-3 py-2 text-xs flex items-center justify-between
          ${intakeFlags.symptom_score_pct >= 60 ? 'bg-red-50 border-red-200 text-red-700'
          : intakeFlags.symptom_score_pct >= 30 ? 'bg-amber-50 border-amber-200 text-amber-700'
          : 'bg-green-50 border-green-200 text-green-700'}`}>
          <span className="font-semibold">Symptom risk from intake questionnaire</span>
          <span className="font-black text-sm">{intakeFlags.symptom_score_pct}%</span>
        </div>
      )}

      {/* Patient context */}
      {patient && (
        <div className="bg-hud-surface border border-hud-line2/40 rounded-none p-3 text-xs text-hud-ink3 flex gap-4 flex-wrap">
          {patient.age != null && <span>Age: <strong className="text-hud-ink2">{patient.age} yrs</strong></span>}
          {patient.waist_cm != null && <span>Waist: <strong className="text-hud-ink2">{patient.waist_cm} cm</strong></span>}
          {patient.sex && <span>Sex: <strong className="text-hud-ink2">{patient.sex}</strong></span>}
          {patient.family_history_flag != null && (
            <span>Family Hx: <strong className={patient.family_history_flag ? 'text-amber-500' : 'text-green-500'}>
              {patient.family_history_flag ? 'Yes' : 'No'}
            </strong></span>
          )}
        </div>
      )}

      {/* Total score */}
      <div className="bg-hud-bg rounded-none p-4 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-hud-ink2">IDRS Total Score</span>
          <span className={`text-2xl font-black ${riskLabel.color}`}>{total}</span>
        </div>
        <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              total >= 60 ? 'bg-red-500' : total >= 30 ? 'bg-amber-400' : 'bg-green-500'
            }`}
            style={{ width: `${(total / totalMax) * 100}%` }}
          />
        </div>
        <p className={`text-sm font-semibold ${riskLabel.color}`}>{riskLabel.label}</p>
      </div>

      {/* Sliders */}
      <div className="space-y-5">
        {FIELDS.map(f => {
          const isAuto = autofilled.includes(f.key)
          return (
            <div key={f.key} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <label className="text-sm font-semibold text-hud-ink2">{f.label}</label>
                  {isAuto && (
                    <span className="text-[9px] font-black text-nova border border-nova/30 bg-nova/5 px-1.5 py-0.5 rounded-none tracking-widest">
                      AUTO
                    </span>
                  )}
                </div>
                <span className="text-nova font-bold text-lg w-10 text-right">{scores[f.key]}</span>
              </div>
              <input
                type="range"
                min={f.min}
                max={f.max}
                step={f.step}
                value={scores[f.key]}
                onChange={e => setScores(s => ({ ...s, [f.key]: +e.target.value }))}
                className="w-full accent-nova"
              />
              <div className="flex justify-between text-xs text-hud-ink3">
                <span>{f.min}</span>
                <span className="text-center italic">{f.hint}</span>
                <span>{f.max}</span>
              </div>
              {isAuto && f.autoHint && (
                <p className="text-[10px] text-nova/70 text-right">{f.autoHint} — adjust if needed</p>
              )}
            </div>
          )
        })}
      </div>

      <Button onClick={handleSubmit} variant="primary" size="lg" loading={loading} className="w-full">
        Submit IDRS → Next
      </Button>
    </div>
  )
}
