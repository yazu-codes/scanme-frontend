import { findGuest, isIos, whereToAllow } from "./locate";

const iphone = { userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1", platform: "iPhone", maxTouchPoints: 5 };
const mac = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15";

test("instructions fit the browser", () => {
  expect(whereToAllow(iphone)).toBe("ios");
  expect(whereToAllow({ ...iphone, userAgent: iphone.userAgent.replace("Version/18.1", "CriOS/131.0") })).toBe("ios");
  expect(whereToAllow({ ...iphone, userAgent: iphone.userAgent.replace(" Safari/604.1", " [FBAN/FBIOS]") })).toBe("inApp");
  expect(whereToAllow({ userAgent: "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 Chrome/131.0.0.0 Mobile Safari/537.36" })).toBe("android");
  expect(whereToAllow({ userAgent: "Mozilla/5.0 (Linux; Android 14; SM-S911B; wv) AppleWebKit/537.36 Version/4.0 Chrome/131.0 Mobile Safari/537.36" })).toBe("inApp");
  expect(whereToAllow({ userAgent: mac, platform: "MacIntel", maxTouchPoints: 0 })).toBe("computer");
  expect(isIos({ userAgent: mac, platform: "MacIntel", maxTouchPoints: 5 })).toBe(true); // iPad
});

describe("findGuest", () => {
  afterEach(() => {
    jest.restoreAllMocks();
    jest.useRealTimers();
  });
  const at = (accuracy, latitude = 42) => ({ latitude, longitude: 23, accuracy });
  const place = (accuracy, lat = 42) => ({ lat, lng: 23, accuracy });

  // watched: what the exact location answers, one after the other; asked: what
  // the location without GPS does. Errors are { code }.
  const setUp = ({ watched = [], asked, state, answerMs = 5000 }) => {
    let now = 0;
    const calls = { cleared: 0, asked: 0, better: [] };
    jest.spyOn(Date, "now").mockImplementation(() => now);
    const answer = (a, ok, fail) => {
      now += answerMs;
      if (a.code) fail(a);
      else ok({ coords: a });
    };
    Object.defineProperty(navigator, "geolocation", {
      configurable: true,
      value: {
        watchPosition: (ok, fail) => {
          watched.forEach((a) => answer(a, ok, fail));
          return 7;
        },
        clearWatch: (id) => {
          expect(id).toBe(7);
          calls.cleared += 1;
        },
        getCurrentPosition: (ok, fail) => {
          calls.asked += 1;
          answer(asked, ok, fail);
        },
      },
    });
    Object.defineProperty(navigator, "permissions", {
      configurable: true,
      value: state ? { query: async () => ({ state }) } : undefined,
    });
    const stop = new AbortController();
    calls.find = () => findGuest((p) => calls.better.push(p), stop.signal);
    calls.stop = stop;
    return calls;
  };

  test("stops as soon as it is exact", async () => {
    const calls = setUp({ watched: [at(12)] });
    expect(await calls.find()).toEqual(place(12));
    expect(calls.better).toEqual([place(12)]);
    expect(calls.cleared).toBe(1);
  });

  test("shows the first one and then only better ones", async () => {
    const calls = setUp({ watched: [at(900), at(80, 42.1), at(300), at(9, 42.2)] });
    expect(await calls.find()).toEqual(place(9, 42.2));
    expect(calls.better).toEqual([place(900), place(80, 42.1), place(9, 42.2)]);
  });

  test("makes do with the best one after a while", async () => {
    jest.useFakeTimers();
    const calls = setUp({ watched: [at(900), at(60)] });
    const found = calls.find();
    jest.runOnlyPendingTimers();
    expect(await found).toEqual(place(60));
    expect(calls.cleared).toBe(1);
  });

  test("a guest who moves the pin meanwhile stops it", async () => {
    const calls = setUp({ watched: [] });
    const found = calls.find();
    calls.stop.abort();
    await expect(found).rejects.toThrow("stopped");
    expect(calls.cleared).toBe(1);
    expect(calls.asked).toBe(0);
  });

  test("tries without GPS when that gives nothing", async () => {
    const calls = setUp({ watched: [{ code: 3 }], asked: at(40) });
    expect(await calls.find()).toEqual(place(40));
    expect(calls.better).toEqual([place(40)]);
  });

  test("tells refused, closed and not found apart", async () => {
    const refused = { watched: [{ code: 1 }] };
    const denied = setUp({ ...refused, state: "denied" });
    await expect(denied.find()).rejects.toThrow("denied");
    expect(denied.asked).toBe(0);
    await expect(setUp({ ...refused, state: "prompt" }).find()).rejects.toThrow("dismissed");
    // refused before anybody could answer
    await expect(setUp({ ...refused, state: "prompt", answerMs: 20 }).find()).rejects.toThrow("denied");
    // older iPhones have no permissions to look at
    await expect(setUp(refused).find()).rejects.toThrow("denied");
    await expect(setUp({ watched: [{ code: 2 }], asked: { code: 3 } }).find()).rejects.toThrow("unavailable");
  });
});
