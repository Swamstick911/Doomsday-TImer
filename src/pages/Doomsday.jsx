import { Globe2, ShieldAlert } from 'lucide-react'

import Header from '../components/Header'
import Countdown from '../components/Countdown'
import { DOOMSDAY_DATE } from '../data/events'

function StatusItem({ icon: Icon, label, value }) {
    return (
        <div className='status-item'>
            <Icon size={17} strokeWidth={1.4}/>

            <div>
                <span className='status-label'>{label}</span>
                <span className='status-value'>{value}</span>
            </div>
        </div>
    )
}

export default function Doomsday() {
    return (
        <main className='app-shell'>
            <div className='background-grid'/>
            <div className='background-glow'/>

            <Header />

            <section className='hero'>
                <h1 className='hero-title'>
                    DOOMSDAY
                </h1>

                <p className='hero-subtitle'>
                    SOMETHING'S COMING
                    SOMETHING WE MAY NOT BE ABLE TO DETER
                    BEFORE THIS DAY IS DONE, 
                    WE MIGHT FACE WITH AN UNTHINKABLE DECISION
                </p>

                <Countdown targetDate={DOOMSDAY_DATE}/>

                <p className='target-date'>
                    BE READY FOR 18TH DECEMBER 2026...
                </p>
            </section>

            <section className='status-strip'>
                <StatusItem icon={Globe2} label="REALITY STATUS" value="BROKEN.."/>
                <StatusItem icon={ShieldAlert} label="THREAT LEVEL" value="MULTIVERSAL"/>
            </section>

            <footer>
                <span>HELL ANSWERS TO ME..</span>
                <span>FOR I.. AM..</span>
                <span className='doom'>DOOM</span>
            </footer>
        </main>
    )
}