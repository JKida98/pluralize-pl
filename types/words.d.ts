import { WORDS } from './word-list.js';
export type Word = keyof typeof WORDS;
export declare function plural(n: number, word: Word): string;
export declare function plural(n: number, one: string, few: string, many: string): string;
export declare function pluralize(n: number, word: Word): string;
export declare function pluralize(n: number, one: string, few: string, many: string): string;
export declare function createPlural(word: Word): (n: number) => string;
export declare function createPlural(one: string, few: string, many: string): (n: number) => string;
