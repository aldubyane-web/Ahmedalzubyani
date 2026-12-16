import { Fragment } from 'react';
import { Language } from '../data/portfolioData';

interface BidiTextProps {
  text: string;
  lang: Language;
  className?: string;
}

// Matches Latin words/phrases, emails, URLs, handles, and numeric runs without swallowing trailing sentence punctuation.
const BIDI_TOKEN_REGEX =
  /([@]?[A-Za-z0-9](?:[A-Za-z0-9._:/@+-]*[A-Za-z0-9])?(?:\s+[A-Za-z0-9](?:[A-Za-z0-9._:/@+-]*[A-Za-z0-9])?)*)/g;

export function BidiText({ text, lang, className }: BidiTextProps) {
  if (lang !== 'ar') {
    return className ? <span className={className}>{text}</span> : <>{text}</>;
  }

  const parts = text.split(BIDI_TOKEN_REGEX);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (!part) return null;
        if (idx % 2 === 1) {
          return (
            <bdi key={idx} dir="ltr" className="bidi-isolate inline-block">
              {part}
            </bdi>
          );
        }
        return <Fragment key={idx}>{part}</Fragment>;
      })}
    </span>
  );
}
