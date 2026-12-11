const statusPatterns = [
  { variant: 'danger', pattern: /\b(rejected|lost|overdue|urgent|critical|high|late|not interested|not done|absent|failed|declined|expired|cancelled|canceled)\b/ },
  { variant: 'warning', pattern: /\b(pending|due|today|follow[- ]?up|call again|under review|disputed|no proof|no photo|no file|no gps|unavailable|missing|not uploaded|not attached|not updated|not remarked|waiting|awaiting|needs update|required|not submitted|open|medium|held)\b/ },
  { variant: 'success', pattern: /\b(approved|admitted|done|completed|verified|paid|up to date|on track|on schedule|resolved|waived|received|present|interested|followed up|logged|active|live|issued|collected|attached|excellent)\b/ },
  { variant: 'info', pattern: /\b(new|visited|call again|other reason|in progress|scheduled|upcoming|planned|low|ready|submitted|captured|seen)\b/ },
];

export function getRoleStatusVariant(value, heading = 'status') {
  const text = value.trim().toLowerCase();
  const column = heading.toLowerCase();
  const statusColumn = /status|priority|action|proof|photo|remark|stage|outcome|attendance|result|due|completion|follow[- ]?up/i.test(column);
  const metricColumn = /\b(kpi|score|rating|progress|admission|delivery|used|attendance|result|completion)\b/i.test(column);
  if (!text || /^[-—]+$/.test(text) || /^\d{1,2}\s+[a-z]{3}\s+\d{4}$/i.test(text)) return null;
  if (!statusColumn && !metricColumn) return null;
  if (/\bno overdue\b/.test(text)) return 'success';

  if ((metricColumn || statusColumn) && (/^\d{1,3}%$/.test(text) || /^\d+(?:\.\d+)?\s*\/\s*\d+$/.test(text))) {
    const [numerator, denominator] = text.includes('/')
      ? text.split('/').map(Number)
      : [Number.parseInt(text, 10), 100];
    const percentage = denominator ? numerator / denominator * 100 : numerator;
    return percentage >= 80 ? 'success' : percentage >= 60 ? 'warning' : 'danger';
  }
  if (/\b(kpi|score|rating)\b/i.test(column) && /^\d{1,3}(?:\.\d+)?$/.test(text)) {
    const score = Number(text);
    return score >= 80 ? 'success' : score >= 60 ? 'warning' : 'danger';
  }

  if (!statusColumn) return null;
  for (const { variant, pattern } of statusPatterns) {
    if (pattern.test(text)) return variant;
  }

  return 'info';
}

export default function RoleStatus({ value, variant }) {
  const text = String(value);
  const statusVariant = variant || getRoleStatusVariant(text) || 'info';
  return <span className={`role-status role-status-${statusVariant}`}>{text}</span>;
}
