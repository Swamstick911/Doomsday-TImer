import { Crown, LockKeyhole } from 'lucide-react'

export default function Header() {
    return (
        <header className='site-header'>
            <a className='brand' href='/' aria-label="Doomsday home">
                <div className='brand-mark'>
                    <Crown size={20} strokeWidth={1.4} />
                </div>

                <div className='brand-copy'>
                    <span className='brand-name'>
                        DOOMSDAY IS COMING...
                    </span>
                </div>
            </a>

            <div className='classification'>
                <LockKeyhole size={13} />
                <span>CLASSIFIED</span>
                <span className='classification-level'>07</span>
            </div>
        </header>
    )
}