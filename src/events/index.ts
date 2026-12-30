import { template as morningRide } from './morning-ride/template';
import { template as youthDay } from './youth-day/template';
import { template as independenceDay } from './independence-day/template';
import { template as sportsDay } from './sports-day/template';
import { template as peaceDay } from './peace-day/template';
import { template as heartDay } from './heart-day/template';
import { template as indianAirForceDay } from './indian-air-force-day/template';
import { template as unDay } from './un-day/template';
import { template as nationalUnityDay } from './national-unity-day/template';
import { template as worldDiabetesDay } from './world-diabetes-day/template';
import { template as menDay } from './men-day/template';
import { template as indianNavyDay } from './indian-navy-day/template';
import { template as vijayDiwas } from './vijay-diwas/template';
import { template as christmasDay } from './christmas-day/template';
import { template as theFirstRun } from './the-first-run/template';
import { TemplateConfig } from '../types';

export const TEMPLATES: TemplateConfig[] = [
  morningRide,
  youthDay,
  independenceDay,
  sportsDay,
  peaceDay,
  heartDay,
  indianAirForceDay,
  unDay,
  nationalUnityDay,
  worldDiabetesDay,
  menDay,
  indianNavyDay,
  vijayDiwas,
  christmasDay,
  theFirstRun,
];

export function getTemplateForEvent(eventName: string): TemplateConfig | null {
  const norm = eventName.toLowerCase().trim();
  if (norm === 'youth-day') {
    return youthDay;
  }
  if (norm === 'independence-day') {
    return independenceDay;
  }
  if (norm === 'sports-day' || norm === 'sports_day') {
    return sportsDay;
  }
  if (norm === 'peace-day' || norm === 'peace_day') {
    return peaceDay;
  }
  if (norm === 'heart-day' || norm === 'heart_day') {
    return heartDay;
  }
  if (norm === 'indian-air-force-day' || norm === 'indian_air_force_day') {
    return indianAirForceDay;
  }
  if (norm === 'un-day' || norm === 'un_day') {
    return unDay;
  }
  if (norm === 'national-unity-day' || norm === 'national_unity_day') {
    return nationalUnityDay;
  }
  if (norm === 'world-diabetes-day' || norm === 'world_diabetes_day') {
    return worldDiabetesDay;
  }
  if (norm === 'men-day' || norm === 'men_day' || norm === 'international-men-day' || norm === 'international_men_day') {
    return menDay;
  }
  if (norm === 'indian-navy-day' || norm === 'indian_navy_day') {
    return indianNavyDay;
  }
  if (norm === 'vijay-diwas' || norm === 'vijay_diwas') {
    return vijayDiwas;
  }
  if (norm === 'christmas-day' || norm === 'christmas_day') {
    return christmasDay;
  }
  if (norm === 'the-first-run' || norm === 'the_first_run') {
    return theFirstRun;
  }
  if (norm) {
    return morningRide;
  }
  return null;
}



