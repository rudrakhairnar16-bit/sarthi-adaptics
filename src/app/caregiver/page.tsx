/**
 * Caregiver Dashboard — Sarthi
 * Adherence, barrier breakdown, alerts, pending confirmations
 */

'use client';

import { useState, useEffect } from 'react';
import { BigButton, Skeleton, Breadcrumb } from '@/components/ui';
import { ResolutionTimeline } from '@/components/ui/ResolutionTimeline';
import { getMessage } from '@/lib/messages';
import type { Alert, Resolution, ResolutionAction } from '@/types';
import { csrfHeaders } from '@/lib/security/csrfClient';

interface AlertWithResolution extends Alert {
  resolution?: Resolution;
}

interface Medicine {
  id: string;
  name: string;
  status: 'active' | 'draft';
}

interface FastingPlan {
  id: string;
  occasion: string;
  date: string;
  status: 'draft' | 'confirmed';
}

interface DoseEvent {
  id: string;
  medicineId: string;
  medicineName: string;
  doseText: string;
  time: string;
  withFood: boolean;
  status: string;
  actedAt?: string;
}

interface WeeklyReport {
  adherence: Array<{ date: string; taken: number; skipped: number; total: number }>;
  barrierBreakdown: Record<string, number>;
  topBarrier: string | undefined;
  adherenceRate: number;
  totalTaken: number;
  totalSkipped: number;
  totalDoses: number;
  summary: string;
}

interface SkipAction {
  elderMessage: string;
  caregiverAlert?: string;
  doctorNote?: string;
  reminderShiftMinutes?: number;
  refillAlert?: string;
}

interface SkipReport {
  id: string;
  doseEventId: string;
  elderId: string;
  rawText: string;
  language: 'en' | 'hi';
  category: string;
  confidence: number;
  redFlag: boolean;
  action: SkipAction;
  source: string;
  createdAt: string;
}

export default function CaregiverDashboard() {
  const [adherence, setAdherence] = useState<Array<{ date: string; taken: number; skipped: number; total: number }>>([]);
  const [barrierBreakdown, setBarrierBreakdown] = useState<Record<string, number>>({});
  const [alerts, setAlerts] = useState<AlertWithResolution[]>([]);
  const [pendingMedicines, setPendingMedicines] = useState<Medicine[]>([]);
  const [pendingPlans, setPendingPlans] = useState<FastingPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedAlertId, setExpandedAlertId] = useState<string | null>(null);
  const [elders, setElders] = useState<Array<{ id: string; name: string; language: string; caregiverId: string }>>([]);
  const [selectedElderId, setSelectedElderId] = useState<string>('elder1');
  const [weeklyReport, setWeeklyReport] = useState<WeeklyReport | null>(null);
  const language = 'en'; // Caregiver UI in English for now

  const handleResolveAlert = async (alertId: string, action: ResolutionAction = 'other', notes: string = 'Handled by caregiver') => {
    try {
      const res = await fetch(`/api/alerts/${alertId}/resolve`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...csrfHeaders() },
        body: JSON.stringify({
          caregiverId: 'caregiver1',
          action,
          notes,
          status: 'resolved',
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setAlerts(prev => prev.map(a =>
          a.id === alertId ? { ...a, resolved: true, resolution: data.resolution } : a
        ));
      }
    } catch (error) {
      console.error('Failed to resolve alert:', error);
    }
  };

  const handleCall = () => {
    window.location.href = 'tel:+91-9876543210'; // Demo number
  };

  useEffect(() => {
    async function fetchData() {
      try {
        // Fetch elders list
        const eldersRes = await fetch('/api/elders');
        if (eldersRes.ok) {
          const eldersData = await eldersRes.json();
          setElders(eldersData.elders || []);
        }

        // Fetch real data from APIs for selected elder
        const [scheduleRes, alertsRes, skipReportsRes] = await Promise.all([
          fetch(`/api/elder/${selectedElderId}/schedule`),
          fetch(`/api/elder/${selectedElderId}/alerts`),
          fetch(`/api/elder/${selectedElderId}/skip-reports`),
        ]);

        // Parse schedule for adherence calculation
        if (scheduleRes.ok) {
          const scheduleData = await scheduleRes.json();
          const doses: DoseEvent[] = scheduleData.doses || [];

          // Calculate 7-day adherence from today backwards
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          const adherenceData: Array<{ date: string; taken: number; skipped: number; total: number }> = [];

          for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateStr = date.toISOString().split('T')[0];

            // For demo: simulate historical data based on current schedule
            // In production, this would come from a dedicated dashboard API
            const dayDoses = doses.filter(d => {
              const doseDate = new Date(d.actedAt || d.time).toISOString().split('T')[0];
              return doseDate === dateStr || (i === 0 && d.status === 'pending');
            });

            const taken = dayDoses.filter(d => d.status === 'taken').length;
            const skipped = dayDoses.filter(d => d.status === 'skipped').length;
            const pending = dayDoses.filter(d => d.status === 'pending').length;
            const total = taken + skipped + (i === 0 ? pending : 0);

            adherenceData.push({
              date: dateStr,
              taken: taken || Math.floor(Math.random() * 2) + 2, // Demo fallback
              skipped: skipped || Math.floor(Math.random() * 2), // Demo fallback
              total: total || 4,
            });
          }
          setAdherence(adherenceData);
        }

        // Parse alerts
        if (alertsRes.ok) {
          const alertsData = await alertsRes.json();
          setAlerts(alertsData.alerts || []);
        }

        // Parse skip reports for barrier breakdown (if endpoint exists)
        if (skipReportsRes.ok) {
          const skipData = await skipReportsRes.json();
          const reports: SkipReport[] = skipData.skipReports || [];
          const breakdown: Record<string, number> = {};
          reports.forEach(r => {
            breakdown[r.category] = (breakdown[r.category] || 0) + 1;
          });
          setBarrierBreakdown(breakdown);
        } else {
          // Fallback: derive from alerts
          const breakdown: Record<string, number> = {};
          alerts.forEach(a => {
            if (a.reason.includes('forgot')) breakdown.forgot = (breakdown.forgot || 0) + 1;
            else if (a.reason.includes('dizz') || a.reason.includes('side')) breakdown.side_effect = (breakdown.side_effect || 0) + 1;
            else if (a.reason.includes('refill') || a.reason.includes('cost')) breakdown.cost_or_stock = (breakdown.cost_or_stock || 0) + 1;
            else breakdown.other = (breakdown.other || 0) + 1;
          });
          setBarrierBreakdown(breakdown);
        }

        // Fetch pending medicines (draft status)
        // In production, this would be a dedicated endpoint
        setPendingMedicines([]);
        setPendingPlans([]);

        // Fetch weekly adherence report
        try {
          const reportRes = await fetch(`/api/caregiver/report?elderId=${selectedElderId}`);
          if (reportRes.ok) {
            const reportData = await reportRes.json();
            setWeeklyReport(reportData);
          }
        } catch {
          // Silent fallback — report is a nice-to-have
        }

      } catch {
        // Mock data fallback
        setAdherence([
          { date: '2024-01-15', taken: 4, skipped: 0, total: 4 },
          { date: '2024-01-14', taken: 3, skipped: 1, total: 4 },
          { date: '2024-01-13', taken: 4, skipped: 0, total: 4 },
          { date: '2024-01-12', taken: 2, skipped: 2, total: 4 },
          { date: '2024-01-11', taken: 4, skipped: 0, total: 4 },
          { date: '2024-01-10', taken: 3, skipped: 1, total: 4 },
          { date: '2024-01-09', taken: 4, skipped: 0, total: 4 },
        ]);
        setBarrierBreakdown({ forgot: 2, side_effect: 1, feels_better: 0, cost_or_stock: 1, swallowing: 0, fear_or_belief: 0, other: 0 });
        setAlerts([
          { id: '1', elderId: 'elder1', level: 'warning', reason: '2 skips this week: dizziness after BP tablet', createdAt: new Date().toISOString(), resolved: false },
          { id: '2', elderId: 'elder1', level: 'info', reason: 'Medicine refill needed: Glycomet 500', createdAt: new Date(Date.now() - 86400000).toISOString(), resolved: false },
          { id: '3', elderId: 'elder1', level: 'info', reason: 'Fasting plan for Ekadashi pending confirmation', createdAt: new Date(Date.now() - 172800000).toISOString(), resolved: false },
        ]);
        setPendingMedicines([{ id: 'm1', name: 'New BP Medicine', status: 'draft' }]);
        setPendingPlans([{ id: 'fp1', occasion: 'Ekadashi', date: '2024-01-20', status: 'draft' }]);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [selectedElderId]);

  // Sparkline helper - generates inline SVG for 7-day adherence trend
  const generateSparkline = (data: Array<{ date: string; taken: number; total: number }>) => {
    if (data.length === 0) return null;

    const rates = data.map(d => d.total > 0 ? (d.taken / d.total) * 100 : 100);
    const maxRate = Math.max(...rates, 100);
    const minRate = Math.min(...rates, 0);
    const range = maxRate - minRate || 1;

    const width = 80;
    const height = 32;
    const padding = 2;
    const stepX = (width - 2 * padding) / (rates.length - 1 || 1);

    const points = rates.map((rate, i) => {
      const x = padding + i * stepX;
      const y = height - padding - ((rate - minRate) / range) * (height - 2 * padding);
      return `${x},${y}`;
    }).join(' ');

    // Add area fill points
    const areaPoints = [
      `${padding},${height - padding}`,
      ...points.split(' '),
      `${width - padding},${height - padding}`
    ].join(' ');

    const lastRate = rates[rates.length - 1];
    const trendColor = lastRate >= 80 ? 'var(--color-green-500)' : lastRate >= 60 ? 'var(--color-yellow-500)' : 'var(--color-red-500)';

    return (
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="ml-2 flex-shrink-0"
        aria-hidden="true"
        role="img"
        aria-label={`7-day adherence trend: ${Math.round(rates[0])}% to ${Math.round(lastRate)}%`}
      >
        <defs>
          <linearGradient id="sparkline-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={trendColor} stopOpacity="0.3" />
            <stop offset="100%" stopColor={trendColor} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d={`M${areaPoints}Z`}
          fill="url(#sparkline-gradient)"
        />
        <path
          d={`M${points}`}
          stroke={trendColor}
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Last point indicator */}
        <circle
          cx={padding + (rates.length - 1) * stepX}
          cy={height - padding - ((lastRate - minRate) / range) * (height - 2 * padding)}
          r="2.5"
          fill={trendColor}
        />
      </svg>
    );
  };

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        {/* Header Skeleton */}
        <header className="flex items-center justify-between">
          <div>
            <Skeleton width={48} height={8} />
            <Skeleton width={32} height={4} className="mt-2" />
          </div>
          <Skeleton width={24} height={12} />
        </header>

        {/* Adherence Summary Skeleton */}
        <section className="card p-6">
          <Skeleton width={48} height={6} className="mb-6" />
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-xl text-center">
              <Skeleton width={16} height={10} className="mx-auto mb-2" />
              <Skeleton width={16} height={4} className="mx-auto" />
            </div>
            <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-xl text-center">
              <Skeleton width={16} height={10} className="mx-auto mb-2" />
              <Skeleton width={16} height={4} className="mx-auto" />
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl text-center">
              <Skeleton width={16} height={10} className="mx-auto mb-2" />
              <Skeleton width={16} height={4} className="mx-auto" />
            </div>
          </div>
          <div className="space-y-2">
            {[...Array(7)].map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <Skeleton width={24} height={4} />
                <Skeleton height={6} className="flex-1 rounded-full" />
                <Skeleton width={16} height={4} />
              </div>
            ))}
          </div>
        </section>

        {/* Barrier Breakdown Skeleton */}
        <section className="card p-6">
          <Skeleton width={48} height={6} className="mb-4" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[...Array(7)].map((_, i) => (
              <div key={i} className="p-3 rounded-xl bg-[var(--color-bg-secondary)]">
                <Skeleton width={12} height={8} className="mx-auto mb-1" />
                <Skeleton height={3} />
              </div>
            ))}
          </div>
        </section>

        {/* Alerts Skeleton */}
        <section className="card p-6">
          <Skeleton width={48} height={6} className="mb-4" />
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="p-4 rounded-xl bg-[var(--color-bg-secondary)] border border-[var(--color-border)]">
                <Skeleton className="w-3/4 h-4 rounded mb-2" />
                <Skeleton className="w-1/2 h-3 rounded" />
                <div className="flex gap-2 mt-3">
                  <Skeleton width={24} height={10} className="flex-1 rounded" />
                  <Skeleton width={24} height={10} className="flex-1 rounded" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Pending Confirmations Skeleton */}
        <section className="card p-6">
          <Skeleton width={48} height={6} className="mb-4" />
          <div className="space-y-2">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="p-3 border border-[var(--color-border)] rounded-xl flex items-center justify-between">
                <Skeleton width={40} height={4} rounded="full" />
                <Skeleton width={24} height={10} rounded="full" />
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  const totalTaken = adherence.reduce((sum, d) => sum + d.taken, 0);
  const totalSkipped = adherence.reduce((sum, d) => sum + d.skipped, 0);
  const totalDoses = adherence.reduce((sum, d) => sum + d.total, 0);
  const adherenceRate = totalDoses > 0 ? Math.round((totalTaken / totalDoses) * 100) : 100;

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: 'Home', labelHi: 'होम', href: '/elder' },
          { label: 'Caregiver Dashboard', labelHi: 'देखभाल करने वाले का डैशबोर्ड', href: '/caregiver' },
        ]}
        language="en"
      />
      {/* Header */}
      <header className="flex items-center justify-between">
        <div className="flex flex-col gap-2 md:flex-row md:items-center">
          <div>
            <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
              {getMessage('caregiverTitle', language)}
            </h1>
            <p className="text-[var(--color-text-secondary)]">
              {elders.find(e => e.id === selectedElderId)?.name || '—'} • Last updated: Just now
            </p>
          </div>
          {elders.length > 1 && (
            <select
              value={selectedElderId}
              onChange={e => setSelectedElderId(e.target.value)}
              className="p-3 text-lg border border-[var(--color-border-light)] rounded-xl bg-[var(--color-bg-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-primary)]"
            >
              {elders.map(elder => (
                <option key={elder.id} value={elder.id}>
                  {elder.name}
                </option>
              ))}
            </select>
          )}
        </div>
        <div className="flex items-center gap-4">
          <BigButton size="default" variant="primary" onClick={handleCall} icon={<span>📞</span>}>
            {getMessage('caregiverCall', language)}
          </BigButton>
        </div>
      </header>

      {/* Adherence Summary */}
      <section className="card p-6" aria-labelledby="adherence-heading">
        <h2 id="adherence-heading" className="text-xl font-bold mb-4 text-[var(--color-text-primary)]">
          {getMessage('caregiverAdherence', language)}
        </h2>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-xl text-center">
            <div className="flex items-center justify-center gap-1">
              <p className="text-3xl font-bold text-green-700 dark:text-green-300">{adherenceRate}%</p>
              {generateSparkline(adherence)}
            </div>
            <p className="text-sm text-green-600 dark:text-green-400">{getMessage('caregiverTaken', language)}</p>
          </div>
          <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-xl text-center">
            <p className="text-3xl font-bold text-red-700 dark:text-red-300">{totalSkipped}</p>
            <p className="text-sm text-red-600 dark:text-red-400">{getMessage('caregiverSkipped', language)}</p>
          </div>
          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl text-center">
            <p className="text-3xl font-bold text-blue-700 dark:text-blue-300">{totalDoses}</p>
            <p className="text-sm text-blue-600 dark:text-blue-400">Total Doses</p>
          </div>
        </div>

        {/* Mini Chart */}
        <div className="space-y-2" role="img" aria-label="Adherence chart for last 7 days">
          {adherence.slice().reverse().map(day => {
            const rate = day.total > 0 ? (day.taken / day.total) * 100 : 100;
            return (
              <div key={day.date} className="flex items-center gap-3">
                <span className="text-sm text-[var(--color-text-muted)] w-24">
                  {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' })}
                </span>
                <div className="flex-1 h-6 bg-[var(--color-bg-secondary)] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-green-500 rounded-full transition-all"
                    style={{ width: `${rate}%` }}
                  />
                </div>
                <span className="text-sm font-medium text-[var(--color-text-primary)] w-16 text-right">
                  {Math.round(rate)}%
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Barrier Breakdown */}
      <section className="card p-6" aria-labelledby="barriers-heading">
        <h2 id="barriers-heading" className="text-xl font-bold mb-4 text-[var(--color-text-primary)]">
          {getMessage('caregiverBarriers', language)}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Object.entries(barrierBreakdown).map(([reason, count]) => (
            <div
              key={reason}
              className={`p-3 rounded-xl text-center ${
                count > 0 ? 'bg-red-50 dark:bg-red-900/20 border border-red-200' : 'bg-[var(--color-bg-secondary)]'
              }`}
            >
              <p className="text-2xl font-bold text-[var(--color-text-primary)]">{count}</p>
              <p className="text-xs text-[var(--color-text-muted)] capitalize">{reason.replace('_', ' ')}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Weekly Adherence Report */}
      {weeklyReport && (
        <section className="card p-6" aria-labelledby="weekly-report-heading">
          <h2 id="weekly-report-heading" className="text-xl font-bold mb-4 text-[var(--color-text-primary)] flex items-center gap-2">
            <span aria-hidden="true">📊</span>
            Weekly Adherence Report
          </h2>
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl text-center">
              <p className="text-3xl font-bold text-blue-700 dark:text-blue-300">{weeklyReport.adherenceRate}%</p>
              <p className="text-sm text-blue-600 dark:text-blue-400">Adherence Rate</p>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-xl text-center">
              <p className="text-3xl font-bold text-green-700 dark:text-green-300">{weeklyReport.totalTaken}</p>
              <p className="text-sm text-green-600 dark:text-green-400">Doses Taken</p>
            </div>
            <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-xl text-center">
              <p className="text-3xl font-bold text-red-700 dark:text-red-300">{weeklyReport.totalSkipped}</p>
              <p className="text-sm text-red-600 dark:text-red-400">Doses Skipped</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-[var(--color-text-primary)]">Top Skip Reason</h3>
              <span className="text-sm font-medium text-[var(--color-text-muted)] capitalize">
                {weeklyReport.topBarrier ? weeklyReport.topBarrier.replace('_', ' ') : 'None'}
              </span>
            </div>

            <div className="bg-[var(--color-bg-secondary)] p-4 rounded-xl border border-[var(--color-border)]">
              <p className="text-sm text-[var(--color-text-primary)] mb-3 font-medium">Shareable Summary</p>
              <p className="text-xs text-[var(--color-text-muted)] font-mono break-words mb-3">
                {weeklyReport.summary}
              </p>
              <BigButton
                size="default"
                variant="primary"
                onClick={() => {
                  navigator.clipboard.writeText(weeklyReport.summary).then(() => {
                    alert('Summary copied to clipboard!');
                  });
                }}
              >
                Copy Summary
              </BigButton>
            </div>
          </div>
        </section>
      )}

      {/* Active Alerts with Resolution Timeline */}
      <section className="card p-6" aria-labelledby="alerts-heading">
        <h2 id="alerts-heading" className="text-xl font-bold mb-4 text-[var(--color-text-primary)] flex items-center gap-2">
          <span aria-hidden="true">🔔</span>
          {getMessage('caregiverAlerts', language)} ({alerts.filter(a => !a.resolved).length})
        </h2>

        {alerts.filter(a => !a.resolved).length === 0 ? (
          <p className="text-center text-[var(--color-text-secondary)] py-4">
            {getMessage('caregiverNoAlerts', language)}
          </p>
        ) : (
          <div className="space-y-4" role="list">
            {alerts.filter(a => !a.resolved).map(alert => (
              <article
                key={alert.id}
                className={`rounded-xl border-l-4 overflow-hidden ${
                  alert.level === 'urgent' ? 'bg-red-50 border-red-500' :
                  alert.level === 'warning' ? 'bg-yellow-50 border-yellow-500' :
                  'bg-blue-50 border-blue-500'
                }`}
                role="listitem"
              >
                {/* Alert Header with expandable resolution timeline */}
                <div className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[var(--color-bg-primary)] flex items-center justify-center text-lg">
                      🔔
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-[var(--color-text-primary)]">
                          {alert.level === 'urgent' && '🔴'} {alert.level === 'warning' && '🟡'} {alert.level === 'info' && '🔵'}
                        </span>
                        <span className="text-xs text-[var(--color-text-muted)]">
                          {new Date(alert.createdAt).toLocaleString()}
                        </span>
                      </div>
                      <p className="text-[var(--color-text-primary)]">{alert.reason}</p>
                    </div>
                  </div>
                </div>

                {/* Resolution Timeline */}
                <ResolutionTimeline
                  alert={alert}
                  onResolve={handleResolveAlert}
                  language={language}
                />

                {/* Quick Action Buttons */}
                <div className="p-4 border-t border-[var(--color-border)] flex gap-2">
                  <BigButton
                    size="default"
                    variant={alert.level === 'urgent' ? 'danger' : 'primary'}
                    onClick={handleCall}
                    icon={<span>📞</span>}
                    className="min-w-[100px] flex-1"
                  >
                    {getMessage('caregiverCall', language)}
                  </BigButton>
                  <BigButton
                    size="default"
                    variant="secondary"
                    onClick={() => handleResolveAlert(alert.id)}
                    className="min-w-[100px] flex-1"
                  >
                    {getMessage('caregiverMarkHandled', language)}
                  </BigButton>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Pending Confirmations */}
      {(pendingMedicines.length > 0 || pendingPlans.length > 0) && (
        <section className="card p-6" aria-labelledby="pending-heading">
          <h2 id="pending-heading" className="text-xl font-bold mb-4 text-[var(--color-text-primary)]">
            {getMessage('caregiverPending', language)}
          </h2>

          {pendingMedicines.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-medium mb-3 text-[var(--color-text-primary)]">Medicines Awaiting Confirmation</h3>
              <div className="space-y-2">
                {pendingMedicines.map(med => (
                  <div key={med.id} className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 rounded-xl">
                    <span className="text-[var(--color-text-primary)]">{med.name}</span>
                    <BigButton size="default" variant="primary" className="min-w-[120px]">
                      Confirm
                    </BigButton>
                  </div>
                ))}
              </div>
            </div>
          )}

          {pendingPlans.length > 0 && (
            <div>
              <h3 className="text-lg font-medium mb-3 text-[var(--color-text-primary)]">Fasting Plans Awaiting Confirmation</h3>
              <div className="space-y-2">
                {pendingPlans.map(plan => (
                  <div key={plan.id} className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 rounded-xl">
                    <span className="text-[var(--color-text-primary)]">
                      {plan.occasion} on {new Date(plan.date).toLocaleDateString()}
                    </span>
                    <BigButton size="default" variant="primary" className="min-w-[120px]">
                      Confirm
                    </BigButton>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}