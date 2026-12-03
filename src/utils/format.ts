import type { Scholarship } from '../types/scholarship';

export function formatClassRange(eligibleClasses: number[], isTe: boolean): string {
  if (!eligibleClasses || eligibleClasses.length === 0) {
    return isTe ? 'అన్ని తరగతులు' : 'All Classes';
  }
  const min = Math.min(...eligibleClasses);
  const max = Math.max(...eligibleClasses);
  if (min === max) {
    return isTe ? `తరగతి ${min}` : `Class ${min}`;
  }
  return isTe ? `తరగతులు ${min}–${max}` : `Classes ${min}–${max}`;
}

export function formatIncomeLimit(incomeLimitINR: number | null, isTe: boolean): string {
  if (!incomeLimitINR) {
    return isTe ? 'ప్రత్యేక ఆదాయ పరిమితి లేదు' : 'No specific income limit';
  }
  return `₹${incomeLimitINR.toLocaleString('en-IN')}${isTe ? '/సం.' : '/year'}`;
}

export function formatBenefitAmount(scheme: Scholarship, isTe: boolean): string {
  if (!scheme.benefitAmountINR) {
    return isTe ? 'అధికారిక పోర్టల్ చూడండి' : 'Check official portal';
  }
  return `₹${scheme.benefitAmountINR.toLocaleString('en-IN')}${isTe ? '/సం.' : '/year'}`;
}

export function getDisplayTitle(scheme: Scholarship, isTe: boolean): string {
  return isTe && scheme.nameTe ? scheme.nameTe : scheme.name;
}

export function getDisplayAuthority(scheme: Scholarship, isTe: boolean): string {
  return isTe && scheme.administeringAuthorityTe
    ? scheme.administeringAuthorityTe
    : scheme.administeringAuthority;
}

export function getDisplayBeneficiary(scheme: Scholarship, isTe: boolean): string {
  if (isTe && scheme.beneficiaryGroupTe) return scheme.beneficiaryGroupTe;
  return scheme.beneficiaryGroup || (isTe ? 'పాఠశాల విద్యార్థులు' : 'School Students');
}

