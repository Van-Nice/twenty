import { AppRouter } from '@/app/components/AppRouter';
import { ApolloDevLogEffect } from '@/debug/components/ApolloDevLogEffect';
import { RecoilDebugObserverEffect } from '@/debug/components/RecoilDebugObserver';
import { AppErrorBoundary } from '@/error-handler/components/AppErrorBoundary';
import { AppRootErrorFallback } from '@/error-handler/components/AppRootErrorFallback';
import { ExceptionHandlerProvider } from '@/error-handler/components/ExceptionHandlerProvider';
import { SnackBarComponentInstanceContext } from '@/ui/feedback/snack-bar-manager/contexts/SnackBarComponentInstanceContext';
import { ClickOutsideListenerContext } from '@/ui/utilities/pointer-event/contexts/ClickOutsideListenerContext';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { i18n } from '@lingui/core';
import { I18nProvider } from '@lingui/react';
import { HelmetProvider } from 'react-helmet-async';
import { RecoilRoot } from 'recoil';
import { IconsProvider } from 'twenty-ui/display';
import { initialI18nActivate } from '~/utils/i18n/initialI18nActivate';

initialI18nActivate();

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

export const App = () => {
  return (
    <RecoilRoot>
      <QueryClientProvider client={queryClient}>
        <AppErrorBoundary
          resetOnLocationChange={false}
          FallbackComponent={AppRootErrorFallback}
        >
          <I18nProvider i18n={i18n}>
            <RecoilDebugObserverEffect />
            <ApolloDevLogEffect />
            <SnackBarComponentInstanceContext.Provider
              value={{ instanceId: 'snack-bar-manager' }}
            >
              <IconsProvider>
                <ExceptionHandlerProvider>
                  <HelmetProvider>
                    <ClickOutsideListenerContext.Provider
                      value={{ excludedClickOutsideId: undefined }}
                    >
                      <AppRouter />
                    </ClickOutsideListenerContext.Provider>
                  </HelmetProvider>
                </ExceptionHandlerProvider>
              </IconsProvider>
            </SnackBarComponentInstanceContext.Provider>
          </I18nProvider>
        </AppErrorBoundary>
      </QueryClientProvider>
    </RecoilRoot>
  );
};
