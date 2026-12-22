import React, { useState } from 'react';
import {
  Check,
  ExternalLink,
  Monitor,
  Smartphone,
  Tablet,
  X,
} from 'lucide-react';
import { PORTFOLIO_TEMPLATES, TemplateShowcaseItem } from '../data/portfolioData';

interface TemplatePreviewModalProps {
  template: TemplateShowcaseItem | null;
  onClose: () => void;
  onSelectTemplate: (template: TemplateShowcaseItem) => void;
  onSwitchTemplate: (template: TemplateShowcaseItem) => void;
}

type DeviceSize = 'desktop' | 'tablet' | 'mobile';

export const TemplatePreviewModal: React.FC<TemplatePreviewModalProps> = ({
  template,
  onClose,
  onSelectTemplate,
  onSwitchTemplate,
}) => {
  const [device, setDevice] = useState<DeviceSize>('desktop');

  if (!template) return null;

  const widthClass =
    device === 'desktop'
      ? 'w-full'
      : device === 'tablet'
        ? 'w-[768px] max-w-full'
        : 'w-[390px] max-w-full';

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0A1628]/80 backdrop-blur-sm flex flex-col p-2 sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Live preview of ${template.name}`}
        onClick={(e) => e.stopPropagation()}
        className="flex-1 flex flex-col bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-200"
      >
        {/* Preview Toolbar */}
        <div className="bg-[#0A1628] text-white px-4 py-3 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex flex-wrap items-center gap-3">
            <div>
              <div className="text-[11px] font-mono-tabular text-teal-300 font-semibold">
                {template.number} • {template.brandExample}
              </div>
              <div className="font-display font-bold text-sm sm:text-base">{template.name}</div>
            </div>

            {/* Quick Template Switcher */}
            <div className="hidden lg:flex items-center gap-1 bg-white/10 p-1 rounded-lg ml-2">
              {PORTFOLIO_TEMPLATES.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onSwitchTemplate(t)}
                  className={`px-2.5 py-1 rounded text-xs font-bold cursor-pointer transition-colors ${
                    t.id === template.id
                      ? 'bg-teal-500 text-[#0A1628]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  T{idx + 1}
                </button>
              ))}
            </div>
          </div>

          {/* Device Viewport Toggle */}
          <div className="hidden md:flex items-center gap-1 bg-white/10 p-1 rounded-lg">
            {(
              [
                ['desktop', Monitor, 'Desktop'],
                ['tablet', Tablet, 'Tablet'],
                ['mobile', Smartphone, 'Mobile'],
              ] as Array<[DeviceSize, React.ElementType, string]>
            ).map(([id, Icon, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setDevice(id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-semibold cursor-pointer ${
                  device === id ? 'bg-white text-[#0A1628]' : 'text-slate-300 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <a
              href={template.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">New Tab</span>
            </a>
            <button
              type="button"
              onClick={() => {
                onSelectTemplate(template);
                onClose();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-[#0A1628] text-xs font-bold cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              Choose Template
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Iframe Container */}
        <div className="flex-1 bg-slate-200 p-2 sm:p-4 overflow-auto flex justify-center">
          <iframe
            key={template.id}
            title={`${template.name} Interactive Demo`}
            src={template.demoUrl}
            className={`${widthClass} h-full bg-white rounded-xl shadow-lg border border-slate-300 transition-all duration-300`}
          />
        </div>
      </div>
    </div>
  );
};
