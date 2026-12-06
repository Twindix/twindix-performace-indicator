import { useCallback, useRef, useState } from "react";

import { runAction } from "@/lib/api";
import type { RunActionOptions } from "@/interfaces";


/** Options every create/update hook accepts: where to send server field errors (422). */
export const useMutationAction = <TArgs extends unknown[], TResult>(
    fn: (...args: TArgs) => Promise<TResult>,
    options: RunActionOptions = {},
) => {
    const [isLoading, setIsLoading] = useState(false);
    const fnRef = useRef(fn);
    const optionsRef = useRef(options);
    fnRef.current = fn;
    optionsRef.current = options;

    const mutate = useCallback(async (...args: TArgs): Promise<TResult | null> => {
        setIsLoading(true);
        try {
            return await runAction(() => fnRef.current(...args), optionsRef.current);
        } finally {
            setIsLoading(false);
        }
    }, []);

    return { mutate, isLoading };
};
