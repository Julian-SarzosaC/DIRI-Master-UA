import { useSyncExternalStore } from 'react';
import type { EnrolmentViewModel } from '../viewmodels/EnrolmentViewModel';

export function useEnrolment(viewModel: EnrolmentViewModel) {

    return useSyncExternalStore(
        viewModel.subscribe,
        viewModel.getSnapshot
    );
}