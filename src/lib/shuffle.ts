import { randomInt } from './random';

/**
 * Перемешивание Фишера—Йетса: каждая перестановка равновероятна.
 *
 * Рандом передаётся параметром, чтобы тесты могли проверить результат
 * детерминированно, а приложение — использовать crypto-стойкий источник.
 * Исходный массив не мутируется: в состоянии React это важно, иначе
 * изменение порядка не вызовет перерисовку.
 */
export function shuffle<T>(items: readonly T[], random: (maxExclusive: number) => number = randomInt): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = random(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
