import { useState, useEffect } from 'react';
import { Head } from '@inertiajs/react';

export default function Dashboard({ cars }) {
    const carData = cars?.data || [];

    // State untuk indeks gambar saat ini untuk setiap kategori
    const [sedanIndex, setSedanIndex] = useState(0);
    const [suvIndex, setSuvIndex] = useState(0);
    const [mpvIndex, setMpvIndex] = useState(0);
    const [hatchbackIndex, setHatchbackIndex] = useState(0);
    
    // State untuk jam real-time
    const [time, setTime] = useState(new Date());

    // Filter mobil berdasarkan jenisnya
    const sedans = carData.filter((car) => car.jenis === 'sedan');
    const suvs = carData.filter((car) => car.jenis === 'suv');
    const mpvs = carData.filter((car) => car.jenis === 'mpv');
    const hatchbacks = carData.filter((car) => car.jenis === 'hatchback');

    // Efek untuk mengganti gambar setiap 3 detik
    useEffect(() => {
        const intervalId = setInterval(() => {
            setSedanIndex((prevIndex) => (prevIndex + 1) % sedans.length);
            setSuvIndex((prevIndex) => (prevIndex + 1) % suvs.length);
            setMpvIndex((prevIndex) => (prevIndex + 1) % mpvs.length);
            setHatchbackIndex((prevIndex) => (prevIndex + 1) % hatchbacks.length);
        }, 3000);

        return () => clearInterval(intervalId);
    }, [sedans.length, suvs.length, mpvs.length, hatchbacks.length]);

    // Efek untuk memperbarui jam setiap detik
    useEffect(() => {
        const timerId = setInterval(() => {
            setTime(new Date());
        }, 1000);
        return () => clearInterval(timerId);
    }, []);

    return (
        <div className="relative min-h-screen flex flex-col">
            <Head title="Dashboard" />
            <header className="bg-gray-800 text-white py-4 px-6 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center">
                    <img
                        src="/storage/logo/logo.jpg"
                        alt="Logo"
                        className="h-20 w-20 rounded-full border-2 border-white"
                        style={{ objectFit: 'cover' }}
                    />
                </div>
                {/* Judul dan deskripsi */}
                <div className="flex-grow flex flex-col items-center">
                    <h1 className="text-2xl font-bold">Gibra Auto Mobil</h1>
                    <p>Jln. Hang Tuah, Kel. Air Jambaran, Kec. Mandau, Duri</p>
                    <p>HP: 0852 6570 7480</p>
                </div>
                {/* Jam real-time di sisi kanan */}
                <div className="text-xl flex-shrink-0">
                    {time.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                </div>
            </header>

            <main className="flex-grow">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900 dark:text-gray-100">
                            <div className="flex flex-col items-center justify-center">
                                <div className="flex space-x-4">
                                    {/* Gambar sedan */}
                                    <div className="text-center">
                                        <h2 className="text-xl font-bold mb-2">Sedan</h2>
                                        {sedans.length > 0 ? (
                                            <div className="relative overflow-hidden border-2 border-black rounded-lg shadow-lg w-72 h-48"
                                            style={{ width: '254px', height: '508px', marginRight: '10px', marginLeft:'15px', marginTop:'5px', marginBottom:'5px' }}
                                            >
                                                {sedans.map((car, index) => (
                                                    <img
                                                        key={index}
                                                        src={car.foto}
                                                        alt="Sedan"
                                                        className={`absolute transition-opacity duration-1000 ease-in-out ${index === sedanIndex ? 'opacity-100' : 'opacity-0'}`}
                                                        style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                                                        onError={(e) => (e.target.style.display = 'none')}
                                                    />
                                                ))}
                                            </div>
                                        ) : (
                                            <p>Tidak ada gambar sedan tersedia.</p>
                                        )}
                                    </div>

                                    {/* Gambar SUV */}
                                    <div className="text-center">
                                        <h2 className="text-xl font-bold mb-2">SUV</h2>
                                        {suvs.length > 0 ? (
                                            <div className="relative overflow-hidden border-2 border-black rounded-lg shadow-lg w-72 h-48"
                                            style={{ width: '254px', height: '508px', marginRight: '10px', marginLeft:'15px', marginTop:'5px', marginBottom:'5px' }}
                                            >
                                                {suvs.map((car, index) => (
                                                    <img
                                                        key={index}
                                                        src={car.foto}
                                                        alt="SUV"
                                                        className={`absolute transition-opacity duration-1000 ease-in-out ${index === suvIndex ? 'opacity-100' : 'opacity-0'}`}
                                                        style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                                                        onError={(e) => (e.target.style.display = 'none')}
                                                    />
                                                ))}
                                            </div>
                                        ) : (
                                            <p>Tidak ada gambar SUV tersedia.</p>
                                        )}
                                    </div>

                                    {/* Gambar MPV */}
                                    <div className="text-center">
                                        <h2 className="text-xl font-bold mb-2">MPV</h2>
                                        {mpvs.length > 0 ? (
                                            <div className="relative overflow-hidden border-2 border-black rounded-lg shadow-lg w-72 h-48"
                                            style={{ width: '254px', height: '508px', marginRight: '10px', marginLeft:'15px', marginTop:'5px', marginBottom:'5px' }}
                                            >
                                                {mpvs.map((car, index) => (
                                                    <img
                                                        key={index}
                                                        src={car.foto}
                                                        alt="MPV"
                                                        className={`absolute transition-opacity duration-1000 ease-in-out ${index === mpvIndex ? 'opacity-100' : 'opacity-0'}`}
                                                        style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                                                        onError={(e) => (e.target.style.display = 'none')}
                                                    />
                                                ))}
                                            </div>
                                        ) : (
                                            <p>Tidak ada gambar MPV tersedia.</p>
                                        )}
                                    </div>

                                    {/* Gambar Hatchback */}
                                    <div className="text-center">
                                        <h2 className="text-xl font-bold mb-2">Hatchback</h2>
                                        {hatchbacks.length > 0 ? (
                                            <div className="relative overflow-hidden border-2 border-black rounded-lg shadow-lg w-72 h-48"
                                            style={{ width: '254px', height: '508px', marginRight: '10px', marginLeft:'15px', marginTop:'5px', marginBottom:'5px' }}
                                            >
                                                {hatchbacks.map((car, index) => (
                                                    <img
                                                        key={index}
                                                        src={car.foto}
                                                        alt="Hatchback"
                                                        className={`absolute transition-opacity duration-1000 ease-in-out ${index === hatchbackIndex ? 'opacity-100' : 'opacity-0'}`}
                                                        style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                                                        onError={(e) => (e.target.style.display = 'none')}
                                                    />
                                                ))}
                                            </div>
                                        ) : (
                                            <p>Tidak ada gambar hatchback tersedia.</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <footer className="bg-gray-800 text-white text-center py-4 mt-auto overflow-hidden relative">
                <div
                    style={{
                        position: 'absolute',
                        bottom: '0',
                        left: '0',
                        width: '100%', // Tambahkan lebar 100%
                        whiteSpace: 'nowrap',
                        animation: 'marquee 20s linear infinite',
                        textAlign: 'left', // Ubah text align menjadi left
                    }}
                >
                    Gibra Auto Mobil menyediakan berbagai pilihan mobil berkualitas untuk kebutuhan transportasi anda.
                </div>
            </footer>


            <style>
                {`
                    @keyframes marquee {
                        0% {
                            transform: translateX(100%);
                        }
                        100% {
                            transform: translateX(-100%);
                        }
                    }
                `}
            </style>
        </div>
    );
}
