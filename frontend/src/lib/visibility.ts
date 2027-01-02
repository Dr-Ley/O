import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";

export type VisibilityState = {
  hiddenDestinations: string[];
  hiddenStays: string[];
};

const file = path.join(process.cwd(), "data", "visibility.json");

export async function readVisibility(): Promise<VisibilityState> {
  try {
    const parsed = JSON.parse(await readFile(file, "utf8")) as Partial<VisibilityState>;
    return {
      hiddenDestinations: parsed.hiddenDestinations ?? [],
      hiddenStays: parsed.hiddenStays ?? [],
    };
  } catch {
    return { hiddenDestinations: [], hiddenStays: [] };
  }
}

export async function writeVisibility(state: VisibilityState) {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, `${JSON.stringify(state, null, 2)}\n`);
}

export async function isDestinationVisible(slug: string) {
  const { hiddenDestinations } = await readVisibility();
  return !hiddenDestinations.includes(slug);
}

export async function setStayHidden(slug: string, hidden: boolean) {
  const current = await readVisibility();
  const hiddenStays = new Set(current.hiddenStays);
  if (hidden) hiddenStays.add(slug);
  else hiddenStays.delete(slug);
  await writeVisibility({ ...current, hiddenStays: [...hiddenStays] });
}

export async function syncHiddenStays(stays: { slug: string; status?: string }[]) {
  const current = await readVisibility();
  const hiddenStays = stays.filter((stay) => stay.status && stay.status !== "active").map((stay) => stay.slug);
  await writeVisibility({ ...current, hiddenStays });
}
