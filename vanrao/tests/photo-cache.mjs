import assert from 'node:assert/strict';
import {mergePhotoCache} from '../public/js/core/photo-cache.js';
const a='a'.repeat(64),b='b'.repeat(64),stamp={seconds:1,nanoseconds:2},next={seconds:1,nanoseconds:3};
const initial=mergePhotoCache(null,'key',[[a,{revision:1,envelope:{}},null]]);assert.equal(initial.cursor,null);assert.equal(initial.docs[a].revision,1);
const updated=mergePhotoCache(initial,'key',[[b,{revision:1,envelope:{}},stamp]]);assert.equal(Object.keys(updated.docs).length,2);assert.deepEqual(updated.cursor,stamp);
const repeated=mergePhotoCache(updated,'key',[[b,{revision:1,envelope:{}},stamp],[a,{revision:2,envelope:{}},next]]);assert.deepEqual(repeated.cursor,next);assert.equal(repeated.docs[a].revision,2);
assert.deepEqual(mergePhotoCache(repeated,'key',[]).cursor,next);assert.throws(()=>mergePhotoCache(repeated,'key',[[a,{revision:1},stamp]]));assert.throws(()=>mergePhotoCache(null,'key',[['bad',{revision:1},null]]));console.log('PASS: legacy, delta, inclusive boundary, empty, rollback and invalid id');
