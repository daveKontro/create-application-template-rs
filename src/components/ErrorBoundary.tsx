import {
  type FC,
  type PropsWithChildren,
} from 'react'
import {
  ErrorBoundary as ReactErrorBoundary,
  getErrorMessage,
  type ErrorBoundaryProps,
} from 'react-error-boundary'

// catches errors thrown while rendering its
// child components (including in their effects) 
// and displays a fallback... does not catch 
// errors in event handlers or async code

const ErrorBoundary: FC<PropsWithChildren<
  Pick<ErrorBoundaryProps, 'onError' | 'onReset'>
>> = ({
  children,
  onError,
  onReset,
}) => (
  <ReactErrorBoundary
    onError={onError}
    onReset={onReset}
    fallbackRender={({ error, resetErrorBoundary }) => (
      <div role={'alert'}>
        <p>Something went wrong:</p>
        <pre>{getErrorMessage(error) ?? 'Unknown error'}</pre>
        <button type={'button'} onClick={resetErrorBoundary}>
          <>Try again</>
        </button>
      </div>
    )}
  >
    {children}
  </ReactErrorBoundary>
)

export default ErrorBoundary
