import { getNextLockState } from "./useKeyAttributeLock";

const lockKey = "root:plot_id:false";
const otherLockKey = "root:plot_id:true";

describe("getNextLockState", () => {
  it("locks a filled key of an existing record when the record is unlocked", () => {
    expect(
      getNextLockState({
        lockState: { lockKey: otherLockKey, locked: false },
        lockKey,
        existingRecord: true,
        keyAttributeFilled: true,
      }),
    ).toEqual({ lockKey, locked: true });
  });

  it.each([
    { existingRecord: false, keyAttributeFilled: true },
    { existingRecord: true, keyAttributeFilled: false },
  ])("does not lock the key initially with %p", (params) => {
    expect(
      getNextLockState({
        lockState: { lockKey: otherLockKey, locked: true },
        lockKey,
        ...params,
      }),
    ).toEqual({ lockKey, locked: false });
  });

  it("keeps an unlocked key unlocked while it is emptied and filled again", () => {
    const lockState = { lockKey, locked: false };
    for (const keyAttributeFilled of [true, false, true]) {
      expect(
        getNextLockState({
          lockState,
          lockKey,
          existingRecord: true,
          keyAttributeFilled,
        }),
      ).toBe(lockState);
    }
  });

  it("unlocks a locked key that becomes empty", () => {
    expect(
      getNextLockState({
        lockState: { lockKey, locked: true },
        lockKey,
        existingRecord: true,
        keyAttributeFilled: false,
      }),
    ).toEqual({ lockKey, locked: false });
  });
});
