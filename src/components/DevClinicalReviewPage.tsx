import React from 'react';
import feverDosing from '../content/fever-dosing.json';
import growthGuidance from '../content/who-growth/growth-guidance.json';
import fetalSizeStub from '../content/fetal-size.json';
import omanEpiStub from '../content/oman-epi-schedule.json';
import ancStub from '../content/anc-schedule.json';
import supportContacts from '../content/support-contacts.json';
import askFlowsStub from '../content/ask-flows.json';
import dailyTipsStub from '../content/daily-tips.json';
import fourthTrimesterStub from '../content/fourth-trimester.json';
import lettersStub from '../content/letters.json';
import type { ClinicalEnvelope } from '../content/types';

export default function DevClinicalReviewPage() {
  const datasets: Array<ClinicalEnvelope<unknown>> = [
    feverDosing as ClinicalEnvelope<unknown>,
    growthGuidance as ClinicalEnvelope<unknown>,
    supportContacts as ClinicalEnvelope<unknown>,
    askFlowsStub as ClinicalEnvelope<unknown>,
    dailyTipsStub as ClinicalEnvelope<unknown>,
    fourthTrimesterStub as ClinicalEnvelope<unknown>,
    lettersStub as ClinicalEnvelope<unknown>,
    fetalSizeStub as ClinicalEnvelope<unknown>,
    omanEpiStub as ClinicalEnvelope<unknown>,
    ancStub as ClinicalEnvelope<unknown>,
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-5 pb-10">
      <div className="rounded-3xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 p-5">
        <h1 className="font-display font-extrabold text-xl text-amber-950 dark:text-amber-100">
          Dev-Only Clinical Content Review Screen (Part I)
        </h1>
        <p className="text-xs text-amber-900 dark:text-amber-200 mt-1">
          Only <code>approved</code> datasets ship in <code>npm run build</code> (production).{' '}
          <code>draft</code> datasets are automatically hidden from end users.
        </p>
      </div>

      <div className="space-y-3">
        {datasets.map((ds) => (
          <div
            key={ds.id}
            className="rounded-2xl bg-white dark:bg-[#162222] border border-slate-200 dark:border-teal-900 p-5 space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <strong className="text-base font-extrabold text-[#1f2a2a] dark:text-slate-100">
                {ds.id}
              </strong>
              <span
                className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                  ds.status === 'approved'
                    ? 'bg-emerald-100 text-emerald-900'
                    : 'bg-amber-100 text-amber-900'
                }`}
              >
                {ds.status.toUpperCase()}
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              <strong>Source:</strong> {ds.source} ({ds.sourceVersion})
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              <strong>Reviewed by:</strong> {ds.reviewedBy ?? 'Pending'} •{' '}
              <strong>Date:</strong> {ds.reviewDate ?? '—'} •{' '}
              <strong>Items:</strong> {ds.items.length}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
