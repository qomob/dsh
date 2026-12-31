// 仅扩展多词查询。保留单个词和完整仓库名的字面匹配。
function normalizePhrase(text) {
  return text
    .replace(/[-_\s]+/g, ' ')
    .replace(/([a-z0-9]) (?=\p{Script=Han})/gu, '$1')
    .replace(/(\p{Script=Han}) (?=[a-z0-9])/gu, '$1')
    .trim()
}

export function createRepoMatcher(query) {
  const q = query.trim().toLowerCase()
  if (!q) return () => true
  const phrase = /\s/.test(q) ? normalizePhrase(q) : ''
  return (r) => {
    const text = [r.fullName, r.description, r.descriptionOriginal, ...(r.topics || [])].join(' ').toLowerCase()
    return text.includes(q) || (phrase !== '' && normalizePhrase(text).includes(phrase))
  }
}
