import { getBatterySpecifications, getRegistrations, getStateAnalytics, getVehicles } from './dataService';
import { formatInr, formatNumber } from '../utils/format';

export interface AssistantResponse {
  answer: string;
  sources: string[];
}

// Deterministic local-data assistant — structured for future LLM/RAG backend integration.
export function askEvAssistant(question: string): AssistantResponse {
  const q = question.toLowerCase();

  if (q.includes('lfp') && q.includes('nmc')) {
    const techs = getBatterySpecifications();
    const lfp = techs.find((t) => t.id === 'lfp');
    const nmc = techs.find((t) => t.id === 'nmc');
    return {
      answer: `LFP (${lfp?.energyDensityWhKg}) offers higher thermal stability (${lfp?.thermalStability}) and longer cycle life (${lfp?.cycleLife}), making it popular in Indian passenger cars. NMC (${nmc?.energyDensityWhKg}) provides higher energy density in a compact footprint, making it common in electric two-wheelers and long-range SUVs.`,
      sources: ['EV Mantra Battery Intelligence Dataset', 'NITI Aayog / OEM Technical Disclosures'],
    };
  }

  if (q.includes('state') || q.includes('adoption') || q.includes('highest')) {
    const states = getStateAnalytics(getRegistrations());
    const top3 = states.slice(0, 3);
    return {
      answer: `In the current demonstration dataset, the top 3 states by EV registrations are: ${top3
        .map((s, i) => `${i + 1}. ${s.state} (${formatNumber(s.total)} units)`)
        .join(', ')}.`,
      sources: ['VAHAN Schema Demonstration Dataset (2023-2024)'],
    };
  }

  if (q.includes('budget') || q.includes('value') || q.includes('cheap') || q.includes('under')) {
    const vehicles = getVehicles()
      .filter((v) => v.exShowroomPriceInr !== null)
      .sort((a, b) => (a.exShowroomPriceInr ?? 0) - (b.exShowroomPriceInr ?? 0));
    const top = vehicles.slice(0, 3);
    return {
      answer: `The most affordable EVs in our verified catalog are: ${top
        .map((v) => `${v.manufacturer} ${v.model} (${formatInr(v.exShowroomPriceInr)}, ${v.claimedRangeKm} km claimed)`)
        .join('; ')}. Use the Cost Calculator to evaluate total ownership savings.`,
      sources: ['EV Mantra Vehicle Catalog (Official OEM Ex-Showroom Prices)'],
    };
  }

  if (q.includes('save') || q.includes('cost') || q.includes('petrol')) {
    return {
      answer:
        'Switching from petrol to an EV typically reduces running cost per km by 70–85% depending on state electricity tariffs and vehicle efficiency. For example, at ₹8/kWh and 15 kWh/100 km, an EV car costs ~₹1.20/km vs ~₹6.50/km for petrol at ₹104/L and 16 km/L. Use our Cost Calculator for a personalized TCO breakdown.',
      sources: ['EV Mantra TCO Model', 'CEA Tariff Benchmarks'],
    };
  }

  return {
    answer:
      'I can answer questions about Indian EVs, LFP vs NMC batteries, state-wise adoption in our dataset, and ownership cost savings. For live LLM/RAG queries, connect a backend API in src/services/aiAssistantService.ts.',
    sources: ['EV Mantra Local Knowledge Base'],
  };
}
