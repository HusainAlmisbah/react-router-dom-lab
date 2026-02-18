import { Routes, Route } from 'react-router'
import { useState, useEffect } from 'react'
import Homepage from './pages/Homepage'
import MailboxList from './pages/mailboxlist'
import MailboxDetails from './pages/MailboxDetails'
import MailboxForm from './pages/MailboxForm'
import MailboxService from './Service/MailboxService'

import Navbar from './components/Navbar'

import './App.css'


function App() {

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<main><h1>Post Office</h1></main>} />
        <Route path="/mailboxes" element={<MailboxList />} />
        <Route path="/new-mailbox" element={<MailboxForm />} />
        <Route path="/mailboxes/:mailboxId" element={<MailboxDetails />} />
      </Routes>
    </>
  )
}

export default App
