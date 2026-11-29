const TERMINAL = new Set(["DELIVERED", "DELIVERY_FAILED", "CANCELLED"]);

// One in-flight request; ignore late responses after stop/navigation.
export function createLivePoller({ load, visible, onUpdate, onError, onDenied, onTerminal }) {
  let stopped = false;
  let pending = false;
  let lastDriver = null;
  return {
    stop() { stopped = true; lastDriver = null; },
    async poll() {
      if (stopped || pending || !visible()) return;
      pending = true;
      try {
        const live = await load();
        if (stopped) return;
        if (TERMINAL.has(live.status)) {
          stopped = true;
          lastDriver = null;
          onTerminal(live);
          return;
        }
        lastDriver = live.driver || null;
        onUpdate(live);
      } catch (error) {
        if (stopped) return;
        if ([401, 403, 404].includes(error?.status)) {
          stopped = true;
          lastDriver = null;
          onDenied(error);
        } else {
          onError(error, lastDriver);
        }
      } finally { pending = false; }
    }
  };
}
