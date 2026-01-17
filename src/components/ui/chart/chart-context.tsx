import * as React from 'react';
// eslint-disable-next-line react-refresh/only-export-components
import { ChartContextProps } from './types';

export const ChartContext = React.createContext<ChartContextProps | null>(null);

export function useChart() {
    const context = React.useContext(ChartContext);

    if (!context) {
        throw new Error('useChart must be used within a <ChartContainer />');
    }

    return context;
}
