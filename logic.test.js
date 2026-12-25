import {test} from 'node:test';import assert from 'node:assert/strict';import {calculate,cumulative,validCourse} from './logic.js';
test('credit-weighted GPA differs from simple average',()=>{const a=calculate([{name:'A',credits:3,grade:4},{name:'B',credits:1,grade:0}]);assert.deepEqual(a,{credits:4,points:12,gpa:3});});
test('empty and invalid courses excluded',()=>{assert.equal(calculate([]).gpa,null);assert.equal(validCourse({name:'A',credits:3,grade:4.1}),false);assert.equal(calculate([{name:'A',credits:0,grade:4}]).credits,0);});
test('CGPA combines semesters by credits',()=>{assert.equal(cumulative([{courses:[{name:'A',credits:3,grade:4}]}],[{name:'B',credits:3,grade:2}]).gpa,3);});
