import heroLabImg from '../assets/images/hero_tech_lab_1797083060090.jpg';
import precisionDiagnosticsImg from '../assets/images/about_precision_diagnostics_1797083059627.jpg';
import flashingStationImg from '../assets/images/software_flashing_station_1797083059864.jpg';

const publicBase = import.meta.env.BASE_URL ?? '/';

export const MEDIA_ASSETS = {
  officialLogo: `${publicBase}assets/aistudio/20261213_011722_b8e397db.jpg`,
  founderPromoPortrait: `${publicBase}assets/aistudio/20261213_011803_774160b8.jpg`,
  heroLab: heroLabImg,
  precisionDiagnostics: precisionDiagnosticsImg,
  flashingStation: flashingStationImg,
} as const;
