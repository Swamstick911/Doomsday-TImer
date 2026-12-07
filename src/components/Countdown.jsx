import { useEffect, useState } from 'react'

function getRemainingTime(targetDate) {
    const millisecondsLeft = Math.max(0, targetDate.getTime() - Date.now())

    const secondsLeft = Math.floor(millisecondsLeft / 1000)

    return {
        days: Math.floor(secondsLeft / 86400),
        hours: Math.floor((secondsLeft % 86400) / 3600),
        minutes: Math.floor((secondsLeft % 3600) / 60),
        seconds: secondsLeft % 60,
    }
}

function TimeUnit({ value, label }) {
    return (
        <div className='time-unit'>
            <span className='time-value'>
                {String(value).padStart(2, '0')}
            </span>

            <span className='time-label'>
                {label}
            </span>
        </div>
    )
}

export default function Countdown({ targetDate }) {
    const [time, setTime] = useState(() => 
        getRemainingTime(targetDate)
    )

    useEffect(() => {
        function updateCountdown() {
            setTime(getRemainingTime(targetDate))
        }

        updateCountdown()

        const interval = setInterval(updateCountdown, 1000)

        return () => clearInterval(interval)
    }, [targetDate])

    return (
        <section className='countdown-panel'>
            <div className='countdown-heading'>
                <span>TIME REMAINING</span>
                <span className='countdown-live'>LIVE <span className='live-dot' /></span>
            </div>

            <div className='countdown-grid'>
                <TimeUnit value={time.days} label='DAYS' />
                <TimeUnit value={time.hours} label='HOURS' />
                <TimeUnit value={time.minutes} label='MINUTES' />
                <TimeUnit value={time.seconds} label='SECONDS' />
            </div>
        </section>
    )
}