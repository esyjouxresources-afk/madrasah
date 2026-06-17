import { useLang } from '../context/LangContext'

export default function BottomNav({ active, onNavigate }) {
  const { t } = useLang()
  const T = t.nav
  const TABS = [
    { id: 'home',      icon: '🏠', label: T.home      },
    { id: 'browse',    icon: '📖', label: T.browse     },
    { id: 'murajaah',  icon: '🔄', label: T.murajaah  },
    { id: 'analytics', icon: '📊', label: T.analytics  },
  ]
  return (
    <div className="fixed bottom-0 left-0 right-0 safe-bottom">
      <div className="bg-forest-dark border-t border-white/10 flex">
        {TABS.map(tab => (
          <button key={tab.id} onClick={() => onNavigate(tab.id)}
            className={`flex-1 flex flex-col items-center py-3 gap-0.5 transition-colors active:scale-95 ${active === tab.id ? 'text-gold' : 'text-muted'}`}>
            <span className="text-xl leading-none">{tab.icon}</span>
            <span className="text-xs font-medium">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
