import test from "node:test";
import assert from "node:assert/strict";
import { createLivePoller } from "../map/live-poller.js";
const driver = { lat: 10, lng: 106, capturedAt: "2026-11-29T01:00:00Z" };
const live = { status: "OUT_FOR_DELIVERY", driver };
function setup(load, visible = () => true) {
  const events = [];
  const poller = createLivePoller({ load, visible,
    onUpdate: v => events.push(["update", v]), onError: (e, d) => events.push(["error", d]),
    onDenied: e => events.push(["denied", e.status]), onTerminal: v => events.push(["terminal", v.status]) });
  return { poller, events };
}
test("PCL-LIVE-N updates location on success", async () => {
  const { poller, events } = setup(async () => live); // Arrange
  await poller.poll(); // Act
  assert.deepEqual(events, [["update", live]]); // Assert
});
test("PCL-LIVE-B handles no GPS without fabricating coordinates", async () => {
  const empty = { status: "RECEIVED", driver: null };
  const { poller, events } = setup(async () => empty);
  await poller.poll();
  assert.deepEqual(events, [["update", empty]]);
});
test("PCL-LIVE-A reports stale position after network failure and resumes", async () => {
  let n = 0;
  const { poller, events } = setup(async () => { if (++n === 2) throw new Error("offline"); return live; });
  await poller.poll(); await poller.poll(); await poller.poll();
  assert.deepEqual(events, [["update", live], ["error", driver], ["update", live]]);
});
test("PCL-LIVE-A reports no data on initial error", async () => {
  const { poller, events } = setup(async () => { throw new Error("offline"); });
  await poller.poll();
  assert.deepEqual(events, [["error", null]]);
});
for (const status of [401, 403, 404]) test(`PCL-LIVE-A denies and stops on ${status}`, async () => {
  let n = 0;
  const { poller, events } = setup(async () => { n++; throw Object.assign(new Error("denied"), { status }); });
  await poller.poll(); await poller.poll();
  assert.equal(n, 1); assert.deepEqual(events, [["denied", status]]);
});
for (const status of ["DELIVERED", "DELIVERY_FAILED", "CANCELLED"]) test(`PCL-LIVE-B terminal ${status} stops polling`, async () => {
  let n = 0;
  const { poller, events } = setup(async () => { n++; return { status, driver: null }; });
  await poller.poll(); await poller.poll();
  assert.equal(n, 1); assert.deepEqual(events, [["terminal", status]]);
});
test("PCL-LIVE-B concurrent requests coalesce", async () => {
  let resolve, n = 0;
  const { poller, events } = setup(() => { n++; return new Promise(r => { resolve = r; }); });
  const first = poller.poll(); await poller.poll(); resolve(live); await first;
  assert.equal(n, 1); assert.deepEqual(events, [["update", live]]);
});
test("PCL-LIVE-A ignores late response after leaving page", async () => {
  let resolve;
  const { poller, events } = setup(() => new Promise(r => { resolve = r; }));
  const first = poller.poll(); poller.stop(); resolve(live); await first;
  assert.deepEqual(events, []);
});
test("PCL-LIVE-B skips hidden tab and resumes when visible", async () => {
  let visible = false, n = 0;
  const { poller, events } = setup(async () => { n++; return live; }, () => visible);
  await poller.poll(); assert.equal(n, 0); visible = true; await poller.poll();
  assert.equal(n, 1); assert.deepEqual(events, [["update", live]]);
});
