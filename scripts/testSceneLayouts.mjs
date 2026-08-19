import assert from 'node:assert/strict';
import { chapterSceneProfiles } from '../src/components/3d/chapterSceneProfiles.ts';

const profiles = Object.values(chapterSceneProfiles);

assert.equal(profiles.length, 5, 'VNR should define five chapter scene profiles');
assert.equal(new Set(profiles.map((profile) => profile.layoutId)).size, 5, 'each chapter should use a distinct scene layout');
assert.equal(new Set(profiles.map((profile) => profile.portalPosition.join(','))).size, 5, 'each chapter should place the time gate differently');
assert.equal(new Set(profiles.map((profile) => profile.floorPlan)).size, 5, 'each chapter should use a different floor/environment plan');

console.log('Chapter scene layout profiles ok');
