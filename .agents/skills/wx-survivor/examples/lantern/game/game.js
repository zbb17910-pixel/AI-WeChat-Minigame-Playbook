'use strict';

const start = require('./view');
const rules = require('./core');
const canvas = wx.createCanvas();
const app = start(canvas, rules, callback => requestAnimationFrame(callback));

function resize() {
  const info = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync();
  const safe = info.safeArea;
  const capsule = wx.getMenuButtonBoundingClientRect && wx.getMenuButtonBoundingClientRect();
  const top = Math.max(safe ? safe.top : 0, capsule ? capsule.bottom + 4 : 0);
  app.resize(info.windowWidth, info.windowHeight, info.pixelRatio, top,
    safe ? Math.max(0, info.windowHeight - safe.bottom) : 0);
}
resize();
wx.onWindowResize(resize);
function touches(kind) {
  return event => {
    for (const p of event.changedTouches) app.input(kind, p.identifier, p.clientX, p.clientY);
  };
}
wx.onTouchStart(touches('down'));
wx.onTouchMove(touches('move'));
wx.onTouchEnd(touches('up'));
wx.onTouchCancel(touches('up'));
wx.onHide(app.hide);
wx.onShow(app.show);
