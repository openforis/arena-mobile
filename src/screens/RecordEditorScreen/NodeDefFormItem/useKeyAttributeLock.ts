import { useCallback, useState } from "react";

type Params = {
  canEditRecord: boolean;
  // true when the record already existed when it was opened (not just created)
  existingRecord: boolean;
  keyAttributeFilled: boolean;
  keyAttributeLockAvailable: boolean;
  // identifies the attribute and the editing session: when it changes, the lock state is initialized again
  lockKey: string;
};

type LockState = { lockKey: string; locked: boolean };

export const getNextLockState = ({
  lockState,
  lockKey,
  existingRecord,
  keyAttributeFilled,
}: Pick<Params, "existingRecord" | "keyAttributeFilled" | "lockKey"> & {
  lockState: LockState;
}): LockState => {
  if (lockState.lockKey !== lockKey) {
    return { lockKey, locked: existingRecord && keyAttributeFilled };
  }
  // an emptied key stays unlocked, otherwise it would lock at the first character typed
  return lockState.locked && !keyAttributeFilled
    ? { lockKey, locked: false }
    : lockState;
};

export const useKeyAttributeLock = ({
  canEditRecord,
  existingRecord,
  keyAttributeFilled,
  keyAttributeLockAvailable,
  lockKey,
}: Params) => {
  const [lockState, setLockState] = useState<LockState>({
    lockKey,
    locked: existingRecord && keyAttributeFilled,
  });

  const lockStateNext = getNextLockState({
    lockState,
    lockKey,
    existingRecord,
    keyAttributeFilled,
  });
  if (lockStateNext !== lockState) {
    setLockState(lockStateNext);
  }

  const onKeyLockButtonPress = useCallback(
    () =>
      setLockState((statePrev) => ({
        ...statePrev,
        locked: !statePrev.locked,
      })),
    [],
  );

  return {
    canDisplayKeyLockButton:
      keyAttributeLockAvailable && canEditRecord && keyAttributeFilled,
    keyAttributeLocked: keyAttributeLockAvailable && lockStateNext.locked,
    onKeyLockButtonPress,
  };
};
