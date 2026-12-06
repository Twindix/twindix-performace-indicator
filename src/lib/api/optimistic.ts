/**
 * Show a change straight away, send it, then keep the server's answer or undo the change.
 * `request` resolves to null on failure (as `runAction` and the mutation hooks do).
 */
export const runOptimistic = async <R>({
    apply,
    request,
    rollback,
    onSuccess,
}: {
    apply: () => void;
    request: () => Promise<R | null>;
    rollback: () => void;
    onSuccess?: (result: R) => void;
}): Promise<R | null> => {
    apply();
    const result = await request();
    if (result === null) rollback();
    else onSuccess?.(result);
    return result;
};
