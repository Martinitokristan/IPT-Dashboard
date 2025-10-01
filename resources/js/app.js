/**
 * First we will load all of this project's JavaScript dependencies which
 * includes React and other helpers. It's a great starting point while
 * building robust, powerful web applications using React + Laravel.
 */

require('./bootstrap');

/**
 * Next, we will create a fresh React component instance and attach it to
 * the page. Then, you may begin adding components to this application
 * or customize the JavaScript scaffolding to fit your unique needs.
 */

import React from 'react'
import ReactDOM from 'react-dom'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import Login from './components/login'
import WelcomeP from './components/welcomep'
import DashboardShell from './components/DashboardShell'
import DashboardOverview from './components/DashboardOverview'
import Faculty from './components/Faculty'
import Student from './components/Student'
import Report from './components/Report'
import Settings from './components/Settings'
import Profile from './components/Profile'

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<WelcomeP />} />
                <Route path="/login" element={<Login />} />
                <Route path="/dashboard" element={<DashboardShell />}>
                    <Route index element={<DashboardOverview />} />
                    <Route path="faculty" element={<Faculty />} />
                    <Route path="student" element={<Student />} />
                    <Route path="report" element={<Report />} />
                    <Route path="settings" element={<Settings />} />
                    <Route path="profile" element={<Profile />} />
                </Route>
            </Routes>
        </Router>
    )
}

if (document.getElementById('app')) {
    ReactDOM.render(<App />, document.getElementById('app'))
}
