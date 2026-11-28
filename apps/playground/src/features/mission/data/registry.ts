import { epaMission } from './epa';
import { oauthMission } from './oauth';
import { walkthroughMissions } from './protocol-walkthroughs';

export const missions = [oauthMission, epaMission, ...walkthroughMissions];
export const catalogMissions = [
  oauthMission,
  epaMission,
  ...walkthroughMissions.filter((mission) => mission.family === 'saml'),
];
export const oauthVariants = [
  oauthMission,
  ...walkthroughMissions.filter((mission) => mission.family === 'oauth'),
] as const;
