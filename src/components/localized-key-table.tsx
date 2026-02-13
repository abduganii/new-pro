import { useLocalizedKey } from "@/hooks/use-localized-key";

import TablePopaver from "./table-popaver";

interface LocalizedKeyTableProps {
  row: {
    original: Record<string, unknown>;
  };
  isTextArea?: boolean;
  field: string; // renamed from key
}

export default function LocalizedKeyTable({
  row,
  isTextArea,
  field,
}: LocalizedKeyTableProps) {
  const { getLocalizedKey } = useLocalizedKey({});
  return isTextArea ? (
    <TablePopaver
      text={field}
      disc={row?.original?.[getLocalizedKey(field)] as string}
    />
  ) : (
    <p>{row?.original?.[getLocalizedKey(field)] as string}</p>
  );
}
