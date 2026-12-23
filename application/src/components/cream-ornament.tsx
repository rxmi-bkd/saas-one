import { Ornament } from "@/components/ornament";

const SIZE = 256;

// The ornament cut by the top right corner of the cream pages. The page must hide what overflows.
export function CreamOrnament() {
  return <Ornament size={SIZE} opacity={0.3} style={{ position: "absolute", top: -80, right: -96 }} />;
}
