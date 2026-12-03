import { Sparkles, UserCheck } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

interface DemoProfileBarProps {
  onProfileSelect?: (profileId: string) => void;
  navigateToCatalog?: boolean;
}

export function DemoProfileBar({ onProfileSelect, navigateToCatalog = false }: DemoProfileBarProps) {
  const { demoProfiles, activeProfile, loadDemoProfile, t, isTe } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSelect = (profileId: string) => {
    loadDemoProfile(profileId);
    if (onProfileSelect) {
      onProfileSelect(profileId);
    } else if (navigateToCatalog && location.pathname !== '/scholarships') {
      navigate('/scholarships');
    }
  };

  return (
    <div className="border-b border-slate-200/80 bg-slate-100/80">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-2.5 sm:px-6 lg:px-8">
        <div className="mr-1 flex items-center gap-1.5 text-xs font-semibold text-[#0A2540]">
          <Sparkles className="h-3.5 w-3.5 text-[#0D9488]" />
          <span>{t('demoBarTitle')}</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {demoProfiles.map((profile) => {
            const isActive = activeProfile?.id === profile.id;
            const shortLabel = isTe
              ? profile.titleTe.split('—')[0].trim() + ': ' + profile.studentName
              : `${profile.id.replace('profile_', 'Profile ').toUpperCase()}: ${profile.studentName} (Cl. ${profile.currentClass})`;

            return (
              <button
                key={profile.id}
                type="button"
                onClick={() => handleSelect(profile.id)}
                title={isTe ? profile.titleTe : `${profile.title} — ${profile.description}`}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-all ${
                  isActive
                    ? 'border-[#1E40AF] bg-[#1E40AF] text-white shadow-sm'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50/60 hover:text-[#1E40AF]'
                }`}
              >
                {isActive && <UserCheck className="h-3 w-3" />}
                <span>{shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

