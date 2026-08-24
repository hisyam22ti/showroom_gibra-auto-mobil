import { useState, useEffect } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";

export default function Dashboard({ auth, cars }) {
    const carData = cars?.data || [];

    // State untuk indeks gambar saat ini
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        // Mengganti gambar setiap 3 detik (3000 ms)
        const intervalId = setInterval(() => {
            setCurrentImageIndex(
                (prevIndex) => (prevIndex + 1) % carData.length
            );
        }, 3000);

        // Membersihkan interval saat komponen tidak lagi di-render
        return () => clearInterval(intervalId);
    }, [carData]);

    // State untuk jam real-time
    const [time, setTime] = useState(new Date());

    // Efek untuk memperbarui jam setiap detik
    useEffect(() => {
        const timerId = setInterval(() => {
            setTime(new Date());
        }, 1000);
        return () => clearInterval(timerId);
    }, []);

    return (
        <div className="flex flex-col min-h-screen">
            <Head title="Dashboard2" />
            <div className="flex flex-grow">
                <div className="w-1/2 bg-gray-800 text-white p-6 flex flex-col justify-center items-center">
                    <div className="text-4xl flex-shrink-0 mb-4">
                        {time.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                    </div>
                    <img
                        src="/storage/logo/logo.jpg"
                        alt="Logo"
                        className="w-25 h-25 rounded-full border-4 border-white mb-6"
                    />
                    <h1 className="text-3xl font-bold text-center">Gibra Auto Mobil</h1>
                    <p className="text-xl text-center">Jln. Hang Tuah, Kel. Air Jambaran, Kec. Mandau, Duri</p>
                    <p className="text-xl text-center">HP: 0852 6570 7480</p>
                </div>

                <div className="w-1/2 bg-white p-6 flex items-center justify-center">
                    {carData.length > 0 ? (
                        <div className="relative overflow-hidden border-2 border-black rounded-lg shadow-lg" style={{ width: '300px', height: '600px' }}>
                            {carData.map((car, index) => (
                                <img
                                    key={index}
                                    src={car.foto}
                                    alt="Car"
                                    className={`absolute transition-opacity duration-1000 ease-in-out ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'}`}
                                    style={{ width: '300px', height: '600px', objectFit: 'cover' }} // Menambahkan style untuk tinggi dan lebar
                                    onError={(e) => (e.target.style.display = "none")} // Sembunyikan gambar jika tidak ada
                                />
                            ))}
                        </div>
                    ) : (
                        <p>Tidak ada gambar mobil tersedia.</p>
                    )}
                </div>
            </div>
            <footer className="bg-gray-700 text-white text-center py-4 mt-auto overflow-hidden relative">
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
