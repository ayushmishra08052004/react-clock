import { useEffect, useState } from "react"

const Clock = () => {
    const [date, setDate] = useState(0)
    const [year, setYear] = useState(0)
    const [month, setMonth] = useState(0)
    const [day, setDay] = useState(0)
    const [hour, setHour] = useState(0)
    const [min, setMin] = useState(0)
    const [seconds, setSeconds] = useState(0)

    useEffect(() => {
        let timerId
        timerId = setInterval(() => {
            const now = new Date();
            setDate(now.getDate())
            setDay(now.getDay())
            setMonth(now.getMonth() + 1) // Fixed: Added +1 to make month 1-12 instead of 0-11
            setYear(now.getFullYear())
            setHour(now.getHours())
            setMin(now.getMinutes())
            setSeconds(now.getSeconds())
        }, 1000)
        return () => clearInterval(timerId);
    }, [])

    const getDay = () => {
        switch (day) {
            case 0: return <span className="text-red-500 font-semibold">Sunday</span>;
            case 1: return <span className="text-blue-500 font-semibold">Monday</span>;
            case 2: return <span className="text-green-500 font-semibold">Tuesday</span>;
            case 3: return <span className="text-yellow-500 font-semibold">Wednesday</span>;
            case 4: return <span className="text-purple-500 font-semibold">Thursday</span>;
            case 5: return <span className="text-pink-500 font-semibold">Friday</span>;
            case 6: return <span className="text-indigo-500 font-semibold">Saturday</span>;
            default: return <span className="text-gray-500">Unknown</span>;
        }
    }

    // Format numbers to always show 2 digits
    const formatNumber = (num:number) => num.toString().padStart(2, '0')

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl p-8 max-w-md w-full border border-white/20">
                {date === 0 ? (
                    <div className="text-center py-8">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
                        <h1 className="text-xl font-semibold text-gray-600 mt-4">Loading Clock...</h1>
                    </div>
                ) : (
                    <>
                        <h1 className="text-4xl font-bold text-center text-gray-800 mb-2">My Clock</h1>
                        <div className="text-center mb-6">
                            <p className="text-lg text-gray-600">Real Time Clock</p>
                        </div>
                        
                        {/* Date Display */}
                        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl p-4 mb-6 text-white text-center shadow-lg">
                            <div className="text-2xl font-bold tracking-wide">
                                {formatNumber(date)}/{formatNumber(month)}/{year}
                            </div>
                        </div>

                        {/* Time Display */}
                        <div className="bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl p-6 mb-6 text-white text-center shadow-lg">
                            <h2 className="text-sm font-semibold mb-2 opacity-90">CURRENT TIME</h2>
                            <div className="text-3xl font-mono font-bold tracking-wider">
                                {formatNumber(hour)}:{formatNumber(min)}:{formatNumber(seconds)}
                            </div>
                        </div>

                        {/* Day Display */}
                        <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
                            <div className="text-center">
                                <p className="text-sm text-gray-500 mb-1">Today is</p>
                                <div className="text-xl">{getDay()}</div>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}

export default Clock