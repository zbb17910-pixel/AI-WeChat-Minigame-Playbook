'use strict';
const assert = require('node:assert/strict');

// Work in CSS pixels or WeChat window coordinates, before drawing-buffer scaling.
function mapTouch(point, viewport) {
  const { width, height, top = 0, bottom = 0 } = viewport;
  const usableHeight = height - top - bottom;
  if (width <= 0 || usableHeight <= 0) return null;
  const scale = Math.min(width / 360, usableHeight / 600);
  const left = (width - 360 * scale) / 2;
  const offsetY = top + (usableHeight - 600 * scale) / 2;
  const x = (point.x - left) / scale;
  const y = (point.y - offsetY) / scale;
  if (x < 0 || x > 360 || y < 0 || y > 600) return null;
  return [Math.round(x), Math.round(y)];
}

const web = { width: 390, height: 780 };
const phone = { width: 390, height: 844, top: 48, bottom: 16 };
assert.deepEqual(mapTouch({ x: 195, y: 390 }, web), [180, 300]);
assert.deepEqual(mapTouch({ x: 195, y: 438 }, phone), [180, 300]);
assert.deepEqual(mapTouch({ x: 65, y: 178 }, phone), [60, 60]);
assert.equal(mapTouch({ x: 195, y: 60 }, phone), null);
assert.equal(mapTouch({ x: 195, y: 800 }, phone), null);
assert.equal(mapTouch({ x: 40, y: 300 }, { width: 960, height: 600 }), null);
console.log('坐标换算通过，网页与手机中心均映射到 (180, 300)，留白区触点已排除。');
