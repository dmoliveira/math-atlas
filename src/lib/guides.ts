import type { ChapterGuides } from '../guides/paper.tsx'
const chapters = import.meta.glob<{ default: ChapterGuides }>(['../guides/*.tsx', '!../guides/paper.tsx'])
export async function loadGuides(id: string) {
  return (await chapters['../guides/' + id + '.tsx']()).default
}
