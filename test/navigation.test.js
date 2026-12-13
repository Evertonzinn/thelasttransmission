import test from 'node:test';
import assert from 'node:assert/strict';
import {canMove,arrival,levels,findTarget} from '../src/navigation.js';
test('both elevator arrivals are within their walkable floor',()=>{for(const level of ['ground','cabin']){const [x,y,z]=arrival(level);assert.equal(y,levels[level].eye);assert.equal(canMove(level,x,z,[]),true);}});
test('cabin cannot walk outside glass perimeter; ground remains open',()=>{assert.equal(canMove('cabin',7,-17,[]),false);assert.equal(canMove('cabin',0,-9,[]),false);assert.equal(canMove('ground',7,-17,[]),true);});
test('collision applies only to the relevant height',()=>{const wall={x:2,y:2,z:-17,w:2,h:4,d:2};assert.equal(canMove('ground',2,-17,[wall]),false);assert.equal(canMove('cabin',2,-17,[wall]),true);});
test('interaction requires correct floor and forward direction',()=>{const t={floor:'cabin',o:{position:{x:0,y:33.7,z:-15}}};const o={x:0,y:33.7,z:-13};assert.equal(findTarget([t],'ground',o,{x:0,y:0,z:-1}),null);assert.equal(findTarget([t],'cabin',o,{x:0,y:0,z:1}),null);assert.equal(findTarget([t],'cabin',o,{x:0,y:0,z:-1}),t);});
