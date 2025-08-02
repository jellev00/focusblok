import React from 'react'
import Link from 'next/link';
import Image from 'next/image';
import Alarm from '../../../public/alarm-clock.svg'
import Calendar from '../../../public/calendar.svg'
import Stats from '../../../public/stats.svg'
import Theme from "../theme/theme";

const navbar = () => {
  return (
    <div className="navbar bg-base-200 rounded-2xl shadow-md w-240 m-auto mt-5">
        <div className="navbar-start">
            <a className="btn btn-ghost text-xl">FocusBlok 🚀</a>
        </div>
        <div className="navbar-center">
            <ul className="menu menu-horizontal px-1 gap-3">
                <li>
                    <Link href="/">     
                        {/* <Image priority src={Alarm} height={14} width={14} alt="Alarm clock"/>  */}
                        ⏰
                        Timer
                    </Link>
                </li>
                <li>
                    <Link href="/stats">     
                        {/* <Image priority src={Stats} height={14} width={14} alt="Alarm clock"/>  */}
                        📊
                        Stats
                    </Link>
                </li>
            </ul>
        </div>
        <div className="navbar-end">
            <Theme />
        </div>
    </div>
  )
}

export default navbar