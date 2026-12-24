"use client";

import { useState } from 'react';
import { Check, Copy, FileCode2, User } from 'lucide-react';
import { Badge } from '../affectui/badge';
import { CodeBlock } from '../affectui/code-block';
import { DownloadButton } from '../motion-brew/download-button';
import { setGlobalViewMode } from '../../lib/viewMode';
import { SITE_LINKS } from '../../data/spotmetal-truth';

interface DocsAgentPanelProps {
  title: string;
  slug: string;
  category: string;
  description: string;
  markdown: string;
}

export function DocsAgentPanel({
  title,
  slug,
  category,
  description,
  markdown,
}: DocsAgentPanelProps) {
  const [copied, setCopied] = useState(false);

  const canonical = slug ? `${SITE_LINKS.siteUrl}/docs/${slug}` : `${SITE_LINKS.siteUrl}/docs`;
  const payload = `---\ntitle: "${title}"\ncategory: "${category}"\nurl: "${canonical}"\nsummary: "${description}"\n---\n\n${markdown}`;

  const copyMd = async () => {
    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const downloadFull = () =>
    fetch(SITE_LINKS.llmsFullTxt)
      .then((r) => r.blob())
      .then((blob) => {
        const href = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = href;
        a.download = 'spotmetal-llms-full.txt';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(href);
      });

  return (
    <div className="agent-surface space-y-6">
      <div className="rounded-2xl bg-white dark:bg-[#131315] border border-[#E7E2D8] dark:border-[#262422] p-5 sm:p-6 space-y-4 shadow-[0_1px_2px_rgba(20,20,19,0.04),0_14px_34px_-18px_rgba(20,20,19,0.14)] dark:shadow-[0_1px_2px_rgba(0,0,0,0.35),0_18px_42px_-18px_rgba(0,0,0,0.72)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="success" size="md">
              AGENT MARKDOWN VIEW
            </Badge>
            <Badge tone="neutral" size="sm">
              {slug ? `/docs/${slug}` : '/docs'}
            </Badge>
          </div>
          <button
            type="button"
            onClick={() => setGlobalViewMode('human')}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FAF8F5] dark:bg-[#1B1A19] hover:bg-[#F3EFE8] dark:hover:bg-[#262422] border border-[#E7E2D8] dark:border-[#262422] text-xs font-mono text-[#141413] dark:text-[#F5F2EB] cursor-pointer"
          >
            <User className="size-3.5 text-[#9A7214] dark:text-[#D4AF37]" aria-hidden="true" />
            <span>Readable Human Guide</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={copyMd}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full cta-primary font-semibold text-xs cursor-pointer"
          >
            {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
            <span>{copied ? 'Copied Guide Markdown' : 'Copy Raw Markdown'}</span>
          </button>

          <DownloadButton
            label="Download llms-full.txt"
            size="135 KB"
            duration={1.5}
            onDownload={downloadFull}
            className="!h-9 !text-xs"
          />

          <a
            href={SITE_LINKS.llmsTxt}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#FAF8F5] dark:bg-[#1B1A19] border border-[#E7E2D8] dark:border-[#262422] text-xs font-mono text-[#9A7214] dark:text-[#D4AF37] hover:underline"
          >
            <FileCode2 className="size-3.5" />
            <span>/llms.txt ↗</span>
          </a>
        </div>
      </div>

      <CodeBlock
        filename={slug ? `${slug}.md` : 'spotmetal-docs-index.md'}
        language="markdown"
        code={payload}
        wrap
        maxHeight={640}
      />
    </div>
  );
}
