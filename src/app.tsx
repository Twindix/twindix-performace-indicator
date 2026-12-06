import { Provider } from "react-redux";
import { RouterProvider } from "react-router-dom";

import { BoundaryErrorClass, ConfirmationHost, IndicatorNetworkError, Toaster } from "@/components";
import { router } from "@/routes";
import { store } from "@/store";

export const App = () => (
    <BoundaryErrorClass>
        <Provider store={store}>
            <RouterProvider router={router} />
            <Toaster />
            <ConfirmationHost />
            <IndicatorNetworkError />
        </Provider>
    </BoundaryErrorClass>
);
