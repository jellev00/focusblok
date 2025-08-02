'use client'
import React, { useState } from 'react'
import Timer from '@/components/timer/timer'
import Studydaycheckbox from "@/components/studydaycheckbox/studydaycheckbox"

const home = () => {

  const [completedSessions, setCompletedSessions] = useState(0);

  return (
    <div className="flex flex-col justify-center items-center mt-20 gap-y-5">
      <Timer onSessionComplete={() => setCompletedSessions(prev => prev + 1)}/>
      <Studydaycheckbox sessionCount={completedSessions} />
    </div>
  )
}

export default home
