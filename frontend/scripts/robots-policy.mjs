// Evaluate the generated robots policy using crawler-group specificity and
// longest matching path rules. Googlebot desktop and smartphone share Googlebot.
export function parseRobots(text) {
  const groups = [], sitemaps = [];
  let group;
  for (const line of text.split(/\r?\n/)) {
    const match = line.replace(/#.*/, '').trim().match(/^([^:]+):\s*(.*)$/);
    if (!match) continue;
    const [, rawField, value] = match;
    const field = rawField.trim().toLowerCase();
    if (field === 'user-agent') {
      if (!group || group.rules.length) {
        group = { agents: [], rules: [] };
        groups.push(group);
      }
      group.agents.push(value.toLowerCase());
    } else if (field === 'sitemap') {
      sitemaps.push(value);
    } else if (group && ['allow', 'disallow'].includes(field)) {
      group.rules.push({ allow: field === 'allow', path: value });
    }
  }
  return { groups, sitemaps };
}

export function canCrawl(policy, crawler, path) {
  const candidates = policy.groups.map(group => ({
    ...group,
    specificity: Math.max(-1, ...group.agents.map(agent =>
      agent === '*' ? 0 : agent === crawler.toLowerCase() ? agent.length : -1)),
  }));
  const specificity = Math.max(-1, ...candidates.map(group => group.specificity));
  const rules = candidates.filter(group => group.specificity === specificity && specificity >= 0)
    .flatMap(group => group.rules).filter(rule => rule.path);
  const matches = rules.filter(rule => {
    const terminal = rule.path.endsWith('$');
    const pattern = (terminal ? rule.path.slice(0, -1) : rule.path)
      .split('*').map(part => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('.*');
    return new RegExp(`^${pattern}${terminal ? '$' : ''}`).test(path);
  }).map(rule => ({ ...rule, length: Buffer.byteLength(rule.path.replace(/\*/g, '').replace(/\$$/, '')) }));
  matches.sort((a, b) => b.length - a.length || Number(b.allow) - Number(a.allow));
  return matches[0]?.allow ?? true;
}
