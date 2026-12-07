export default function TimeUnit({ value, label }) {
    return(
        <div className="time-unit">
            <div className="time-number">
                {String(value).padStart(2, '0')}
            </div>

            <div className="time-label">
                {label}
            </div>
        </div>
    )
}