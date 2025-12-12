import React from 'react'
import CalendarSidebar from './components/CalendarSidebar'
import { ErrorBoundary } from './components/ErrorBoundary'
import emberLogo from './ember-logo.png'
import './App.css'

export default class App extends React.Component {

  render() {
    return (
      <div className='app-container'>
        <header className='app-header'>
          <div className='app-logo'>
            <img src={emberLogo} alt="Ember" />
            <span>Ember</span>
          </div>
          <div className='app-tagline'>
            <span className='app-tagline-text'>
              Keep the warmth alive
            </span>
          </div>
        </header>
        <div className='app-main'>
          <ErrorBoundary>
            <CalendarSidebar/>
          </ErrorBoundary>
        </div>
      </div>
    )
  }
}