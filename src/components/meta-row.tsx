/** 用“·”分隔的元信息，空值自动跳过。 */
export function MetaRow({ items }: { items: (string | undefined)[] }) {
  const shown = items.filter((item): item is string => Boolean(item));
  if (!shown.length) return null;
  return (
    <p className="meta-row">
      {shown.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </p>
  );
}
