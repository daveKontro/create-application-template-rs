import { type FC, type ErrorInfo } from 'react'
import { ThemeProvider } from '@emotion/react'
import {
  type OnErrorCallback,
  type ErrorBoundaryProps,
} from 'react-error-boundary'
import GlobalStyles from '../styles/Global'
import theme from '../styles/theme'
import * as app from '../styles/App.styled'
import { StyledLogo } from '../styles/Logo.styled'
import '../styles/env.css'
import logo from '../assets/logo.svg'
import ErrorBoundary from './ErrorBoundary'
import Counter from './Counter'
import Typewriter from './Typewriter'

const TemplateLink: FC = () => {
  return (
    <app.StyledLink
      href={'https://www.npmjs.com/package/@epic-effx/create-application-template-rs'}
      rel={'noopener noreferrer'}
      target={'_blank'}
    >
      <>here</>
    </app.StyledLink>
  )
}

const App: FC = () => {
  const handleError: OnErrorCallback = (
    error: unknown,
    info: ErrorInfo
  ) => {
    console.error(
      '[App]',
      error,
      info.componentStack
    )
  }

  const handleReset:
    ErrorBoundaryProps['onReset'] = () => {
      window.location.reload()
    }

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <ErrorBoundary
        onError={handleError}
        onReset={handleReset}
      >
        <app.StyledContainer>
          <app.StyledHeader>
            <h1>
              <Typewriter
                text={'Create Application Template RS'}
                speed={50}
              />
            </h1>
            <h2>
              <Typewriter
                text={'Configured and under your control!'}
                speed={50}
                delay={300}
              />
            </h2>
            <h2>
              <Typewriter
                text={'Access the template'}
                speed={50}
                delay={1300}
              >
                <TemplateLink />
              </Typewriter>
            </h2>
          </app.StyledHeader>
          <app.StyledSection>
            <code className={'card--env'}>[NODE_ENV={process.env.NODE_ENV}]</code>
            <code className={'card--env'}>[EXAMPLE={process.env.EXAMPLE}]</code>
          </app.StyledSection>
          <app.StyledSection>
            <StyledLogo src={logo} alt={'logo'}/>
          </app.StyledSection>
          <app.StyledSection>
            <Counter />
          </app.StyledSection>
        </app.StyledContainer>
      </ErrorBoundary>
    </ThemeProvider>
  )
}

export default App
