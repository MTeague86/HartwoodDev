import test from "node:test";
import assert from "node:assert/strict";
import { createState, movePlayer, nearestEnemy, waveConfig, applyShrineHit, completeWave } from "../src/game-core.js";
test("wave difficulty grows while spawn cadence tightens",()=>{assert.ok(waveConfig(8).count>waveConfig(1).count);assert.ok(waveConfig(8).speed>waveConfig(1).speed);assert.ok(waveConfig(8).interval<waveConfig(1).interval)});
test("movement is normalized and clamped to the grove",()=>{const p={x:100,y:100,speed:100};movePlayer(p,{x:1,y:1},1);assert.ok(Math.abs(Math.hypot(p.x-100,p.y-100)-100)<.01);p.x=0;p.y=0;movePlayer(p,{x:-1,y:-1},1);assert.equal(p.x,55);assert.equal(p.y,90)});
test("nearest enemy respects attack range",()=>{const p={x:0,y:0};assert.equal(nearestEnemy(p,[{x:20,y:0},{x:10,y:0}]).x,10);assert.equal(nearestEnemy(p,[{x:300,y:0}]),null)});
test("shrine damage ends the watch at zero",()=>{const s=createState();s.status="playing";applyShrineHit(s,120);assert.equal(s.shrineHealth,0);assert.equal(s.status,"over")});
test("wave completion advances and heals without exceeding 100",()=>{const s=createState();s.shrineHealth=98;completeWave(s);assert.equal(s.wave,2);assert.equal(s.shrineHealth,100);assert.equal(s.waveDelay,2.7)});
