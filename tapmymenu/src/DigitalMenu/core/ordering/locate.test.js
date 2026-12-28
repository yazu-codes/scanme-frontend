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
  afterEach(() => jest.restoreAllMocks());
  const setUp = (answers, state, answerMs = 5000) => {
    let now = 0;
    jest.spyOn(Date, "now").mockImplementation(() => now);
    const asked = [];
    Object.defineProperty(navigator, "geolocation", {
      configurable: true,
      value: {
        getCurrentPosition: (ok, fail, options) => {
          asked.push(options.enableHighAccuracy);
          const answer = answers.shift();
          now += answerMs;
          if (answer.code) fail(answer);
          else ok({ coords: answer });
        },
      },
    });
    Object.defineProperty(navigator, "permissions", {
      configurable: true,
      value: state ? { query: async () => ({ state }) } : undefined,
    });
    return asked;
  };
  const here = { latitude: 42, longitude: 23, accuracy: 10 };

  test("gives the position", async () => {
    setUp([here]);
    expect(await findGuest()).toEqual({ lat: 42, lng: 23, accuracy: 10 });
  });
  test("tries without GPS when that gives nothing", async () => {
    const asked = setUp([{ code: 3 }, here]);
    expect(await findGuest()).toEqual({ lat: 42, lng: 23, accuracy: 10 });
    expect(asked).toEqual([true, false]);
  });
  test("tells refused, closed and not found apart", async () => {
    const asked = setUp([{ code: 1 }], "denied");
    await expect(findGuest()).rejects.toThrow("denied");
    expect(asked).toHaveLength(1);
    setUp([{ code: 1 }], "prompt");
    await expect(findGuest()).rejects.toThrow("dismissed");
    setUp([{ code: 1 }], "prompt", 20); // refused before anybody could answer
    await expect(findGuest()).rejects.toThrow("denied");
    setUp([{ code: 1 }], null); // older iPhones have no permissions to look at
    await expect(findGuest()).rejects.toThrow("denied");
    setUp([{ code: 2 }, { code: 3 }]);
    await expect(findGuest()).rejects.toThrow("unavailable");
  });
});
