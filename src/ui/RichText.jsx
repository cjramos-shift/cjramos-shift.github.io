// Renders content rich text: plain strings plus { emphasis } segments. Never parses HTML (RNF08).
export default function RichText({ segments }) {
  return segments.map((segment, index) =>
    typeof segment === 'string' ? segment : <strong key={index}>{segment.emphasis}</strong>,
  );
}
