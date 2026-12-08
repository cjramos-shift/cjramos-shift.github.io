// Joins language-neutral facts with the texts of one language. A missing text is a content bug,
// so it fails loudly instead of rendering an empty card.
export function mergeTextsById(facts, textsById) {
  return facts.map((fact) => {
    const texts = textsById[fact.id];
    if (!texts) throw new Error(`Missing translated texts for "${fact.id}".`);
    return { ...fact, ...texts };
  });
}
