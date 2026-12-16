import type { SiteConfig } from '../types';
import { kafeKarsbjer } from './kafe-karsbjer';
import { baiCha } from './bai-cha';
import { hairbyKiiba } from './hairbykiiba';
import { rsBarber } from './rs-barber';
import { salongDrottninggatan } from './salong-drottninggatan';

export const sites: SiteConfig[] = [
  kafeKarsbjer,
  baiCha,
  hairbyKiiba,
  rsBarber,
  salongDrottninggatan
];

export type { SiteConfig };
