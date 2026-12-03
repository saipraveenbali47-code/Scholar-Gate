import scholarshipsJson from './scholarships.json';
import demoProfilesJson from './demo-profiles.json';
import type { DemoProfile, Scholarship } from '../types/scholarship';

export const DEFAULT_SCHOLARSHIPS: Scholarship[] = scholarshipsJson as Scholarship[];
export const DEFAULT_DEMO_PROFILES: DemoProfile[] = demoProfilesJson as DemoProfile[];

