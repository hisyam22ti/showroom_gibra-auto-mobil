-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jul 27, 2024 at 07:05 AM
-- Server version: 10.4.25-MariaDB
-- PHP Version: 8.1.10

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `gibra_auto_mobil`
--

-- --------------------------------------------------------

--
-- Table structure for table `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `value` mediumtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `owner` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cars`
--

CREATE TABLE `cars` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `jenis` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `merk` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `foto` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tahun_produksi` int(11) NOT NULL,
  `kondisi` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `kilometer_rendah` int(11) NOT NULL,
  `harga` int(11) NOT NULL,
  `metode_pembayaran` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `cars`
--

INSERT INTO `cars` (`id`, `jenis`, `merk`, `foto`, `tahun_produksi`, `kondisi`, `kilometer_rendah`, `harga`, `metode_pembayaran`, `created_at`, `updated_at`) VALUES
(1, 'sedan', 'Mercedez Benz E-250 Class', 'car/ffqhsFmCnPxXCNuI/05IHCVFJ47SyjTMC6vugi4Ma7ETh6O1Lakb3ggJY.png', 2017, 'Mesin pernah tuning up', 103000, 625000000, 'cash/kredit', '2024-07-24 21:25:12', '2024-07-26 20:16:22'),
(2, 'suv', 'Toyota Fortuner', 'car/U7J9EjG2zsdqfQsI/ROvJVJOBgBFVHofz47poVbnfxFI9v78PVAVIB1hi.png', 2022, 'Bawaan pabrik', 47000, 486000000, 'cash/kredit', '2024-07-24 21:34:58', '2024-07-26 20:17:46'),
(3, 'mpv', 'Toyota Calya', 'car/SrM5m8kRq6yrad9W/LlUssWdQXP9VVjUk6lVafJQuKaiG6fPUBsa0Ozjb.png', 2020, 'Bawaan pabrik', 78000, 187000000, 'cash/kredit', '2024-07-26 00:22:24', '2024-07-26 20:19:15'),
(4, 'hatchback', 'Nissan March', 'car/YWJICuxd8H4slKcA/cbOZdogzXVQrK7r6aceTcyLdiPLJhPjcShqfpeLd.png', 2015, 'Mesin pernah tuning up', 129000, 153000000, 'cash/kredit', '2024-07-26 03:40:50', '2024-07-26 20:19:45'),
(5, 'sedan', 'Honda Civic', 'car/zYwGWHIXylCqG6oo/7gvrPXQadoIw7TSxVdxC9TWi0tQy2KQusD7H2DhT.png', 2018, 'Bemper belakang diganti', 86000, 462000000, 'cash/kredit', '2024-07-26 07:02:34', '2024-07-26 20:21:47'),
(6, 'sedan', 'Mercedez Benz C Class', 'car/8iPmIu4OuuYnm7tt/vV2TvlNF44OoBleEzUvUM9f4DL1HmEE0hIr93fgZ.png', 2019, 'Bemper depan diganti', 87000, 830000000, 'cash', '2024-07-26 07:01:35', '2024-07-26 20:20:30'),
(7, 'sedan', 'Toyota Camry', 'car/cmbKTKqxNP17koi7/OaBeKVpupNG17ylzeRXloyaoGKpcEe4oi7Q5b1R1.png', 2021, 'Bawaan pabrik', 76000, 483000000, 'kredit', '2024-07-26 07:02:02', '2024-07-26 20:21:03'),
(8, 'suv', 'Honda CRV', 'car/6DGK9i5ud5khlfB0/FKw2ZKvQhudhCeRxZjwCS8iIVQOSjcrQ0of6jxON.png', 2016, 'Mesin pernah tuning up', 112000, 356000000, 'kredit', '2024-07-26 07:03:21', '2024-07-26 20:22:35'),
(9, 'suv', 'Suzuki XL7', 'car/XPO56czQJmDAdR5t/YYvVnk2Xqb9HdJMRjeorrEfxERWn4jySLPshjNKo.png', 2022, 'Bawaan pabrik', 42000, 240000000, 'cash/kredit', '2024-07-26 07:03:58', '2024-07-26 20:23:06'),
(10, 'suv', 'Hyundai Palisade', 'car/iMQmuwjKdRJhurpa/UVzCOhNn4thG0ak9jSa7rDSjPg1M3bWuED2Jlore.png', 2017, 'Mesin pernah tuning up', 106000, 750000000, 'cash', '2024-07-26 07:03:00', '2024-07-26 20:22:12'),
(11, 'mpv', 'Daihatsu Sigra', 'car/ZSPRfNbwPh0YDXxV/EtHFqHpmit05BsKv5mCtDnIMFFLzKYYRlo4LvwA7.png', 2018, 'Bemper depan diganti', 105000, 248000000, 'cash', '2024-07-26 07:04:20', '2024-07-26 20:23:35'),
(12, 'mpv', 'Toyota Avanza', 'car/y0SbXanfiv5ysihr/7Nic1Dc8TsM8xG49K3ilzOn3OFms212TJUSZNiiO.png', 2023, 'Bawaan pabrik', 38000, 486000000, 'kredit', '2024-07-26 07:04:46', '2024-07-26 20:23:58'),
(13, 'mpv', 'Toyota Kijang Innova', 'car/yHvywEQw4xUrCt67/oIMQme9jcOf4h7YTJ4lRM08K6YZieJPjfJ2H9F4x.png', 2023, 'Bawaan pabrik', 44000, 482000000, 'cash/kredit', '2024-07-26 07:10:16', '2024-07-26 20:24:16'),
(14, 'hatchback', 'Toyota Yaris', 'car/3YtYF57Vyvf6uzJd/0qGwz57Y9DqBeUFPxIvYKAKNUZuH1klrjoohq53t.png', 2021, 'Bawaan pabrik', 65000, 310000000, 'cash', '2024-07-26 07:10:40', '2024-07-26 20:24:42'),
(15, 'hatchback', 'Mazda 2', 'car/425fGoEwZvnhAARG/0xTQyJu06vksGInekDuvQFxKmCdKtW5CJ1whFUCD.png', 2017, 'Mesin pernah tuning up', 94000, 234000000, 'cash/kredit', '2024-07-26 07:11:52', '2024-07-26 20:25:22'),
(16, 'hatchback', 'Daihatsu Sirion', 'car/6te05TbTyLdoZlLb/R5v3WreyBIXNNv9szyyHYq8fT9lrn3whI5ofB5xT.png', 2018, 'Bemper depan diganti', 110000, 243000000, 'kredit', '2024-07-26 07:11:36', '2024-07-26 20:25:02');

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `connection` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `queue` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `exception` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `queue` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `attempts` tinyint(3) UNSIGNED NOT NULL,
  `reserved_at` int(10) UNSIGNED DEFAULT NULL,
  `available_at` int(10) UNSIGNED NOT NULL,
  `created_at` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `total_jobs` int(11) NOT NULL,
  `pending_jobs` int(11) NOT NULL,
  `failed_jobs` int(11) NOT NULL,
  `failed_job_ids` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `options` mediumtext COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `cancelled_at` int(11) DEFAULT NULL,
  `created_at` int(11) NOT NULL,
  `finished_at` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(12, '2024_07_25_022921_create_dashboards_table', 1),
(13, '0001_01_01_000000_create_users_table', 2),
(14, '0001_01_01_000001_create_cache_table', 2),
(15, '0001_01_01_000002_create_jobs_table', 2),
(16, '2024_07_21_085032_create_cars_table', 2),
(17, '2024_07_25_022921_create_view_table', 2);

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user_agent` text COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `last_activity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `sessions`
--

INSERT INTO `sessions` (`id`, `user_id`, `ip_address`, `user_agent`, `payload`, `last_activity`) VALUES
('mu2hZgRyo7G71vQrTjQ1fVBV9eWvyLULqrAIjUme', 2, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36 Edg/126.0.0.0', 'YTo1OntzOjY6Il90b2tlbiI7czo0MDoiRXhXTkNLU2RKQ1dOa1dQNzZ3b3RJWnFXcDBZNFp1M0N3T05nNzBLZiI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6MjU6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMC9jYXIiO31zOjY6Il9mbGFzaCI7YToyOntzOjM6Im9sZCI7YTowOnt9czozOiJuZXciO2E6MDp7fX1zOjM6InVybCI7YTowOnt9czo1MDoibG9naW5fd2ViXzU5YmEzNmFkZGMyYjJmOTQwMTU4MGYwMTRjN2Y1OGVhNGUzMDk4OWQiO2k6Mjt9', 1722056085);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `remember_token` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `email_verified_at`, `password`, `remember_token`, `created_at`, `updated_at`) VALUES
(1, 'Test User', 'test@example.com', '2024-07-24 20:39:07', '$2y$12$XVz4qXngm..H/XQJ3domSe8///ImEJO5Fh.u4195IjD8z3/ZJU/qy', 'dgS38REFV8', '2024-07-24 20:39:07', '2024-07-24 20:39:07'),
(2, 'Admin', 'admin@mahasiswa.pcr.ac.id', NULL, '$2y$12$GNd6xjAdvYupYg5DNNQMu.JeGkTXwSZNQkaTQd5CkwKM7D0q/gHou', NULL, '2024-07-24 20:40:02', '2024-07-24 20:40:02');

-- --------------------------------------------------------

--
-- Table structure for table `views`
--

CREATE TABLE `views` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `nama` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tampilan` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `views`
--

INSERT INTO `views` (`id`, `nama`, `tampilan`, `created_at`, `updated_at`) VALUES
(2, 'V1', 'view/pmpbfUDaleWR6KE4/QiglS891m9PhSYcx32OVlDDw0Ko3ZzDFRlMKd0sO.png', '2024-07-24 21:10:20', '2024-07-24 21:10:20'),
(3, 'view1', 'view/BHqiCEwNA5MrK8VB/gnPNLv5IWzgBeUIfQd69qLvb9kLJnDjUj5gw7Fj6.png', '2024-07-24 22:13:48', '2024-07-24 22:13:48');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`);

--
-- Indexes for table `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`);

--
-- Indexes for table `cars`
--
ALTER TABLE `cars`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indexes for table `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`);

--
-- Indexes for table `views`
--
ALTER TABLE `views`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `cars`
--
ALTER TABLE `cars`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1519;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `views`
--
ALTER TABLE `views`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
