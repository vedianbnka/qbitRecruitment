-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- Generation Time: Dec 15, 2025 at 08:34 AM
-- Server version: 10.4.28-MariaDB
-- PHP Version: 8.2.4

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `qbit_case3`
--

-- --------------------------------------------------------

--
-- Table structure for table `Categories`
--

CREATE TABLE `Categories` (
  `id` int(11) NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `Categories`
--

INSERT INTO `Categories` (`id`, `name`, `createdAt`, `updatedAt`) VALUES
(1, 'Aquatic & Romantic', '2025-12-15 06:26:28', '2025-12-15 06:26:28'),
(2, 'Floral & Fantasy', '2025-12-15 07:12:53', '2025-12-15 07:12:53'),
(3, 'Oriental', '2025-12-15 07:22:03', '2025-12-15 07:22:03'),
(4, 'Fresh Fruity', '2025-12-15 07:26:23', '2025-12-15 07:26:23');

-- --------------------------------------------------------

--
-- Table structure for table `Products`
--

CREATE TABLE `Products` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `price` int(11) NOT NULL,
  `categoryId` int(11) DEFAULT NULL,
  `photo` varchar(255) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `Products`
--

INSERT INTO `Products` (`id`, `name`, `price`, `categoryId`, `photo`, `createdAt`, `updatedAt`) VALUES
(4, 'Mykonos - Milk Drops Extrait de Parfum 50ml', 194000, 1, 'product/1765782726723-280592080-id-11134207-8224u-mfw6j7s7dclpc2@resize_w900_nl.webp', '2025-12-15 07:12:06', '2025-12-15 07:12:06'),
(5, 'Mykonos - Enchanted Extrait de Parfum 50ml', 164000, 2, 'product/1765782803121-391948757-id-11134207-8224p-mftpzwpxkdu2f2@resize_w900_nl.webp', '2025-12-15 07:13:23', '2025-12-15 07:13:23'),
(6, 'Mykonos - Enchanted Extrait de Parfum 100ml', 259000, 2, 'product/1765783150467-207860004-id-11134207-7ra0j-mdb9qh5zpm7s9b@resize_w900_nl.webp', '2025-12-15 07:19:10', '2025-12-15 07:19:10'),
(7, 'Mykonos - Musk Aura Extrait de Parfum 100ML', 269000, 2, 'product/1765783296416-716662991-id-11134207-8224q-mg2adljcvyfgae@resize_w900_nl.webp', '2025-12-15 07:21:36', '2025-12-15 07:21:36'),
(8, 'Mykonos - Aphrodite Extrait de Parfum 50ml & 100ml', 164000, 3, 'product/1765783359485-273076389-id-11134207-82251-mfw6j7s1she0c4@resize_w900_nl.webp', '2025-12-15 07:22:39', '2025-12-15 07:22:39'),
(9, 'Mykonos x SetiawanAde - Invade Extrait de Parfum 50ml', 239000, 3, 'product/1765783391213-950132609-id-11134207-8224t-mghkaluzz21761@resize_w900_nl.webp', '2025-12-15 07:23:11', '2025-12-15 07:23:11'),
(10, 'Mykonos x SetiawanAde - Invade Extrait de Parfum 50ml', 194000, 4, 'product/1765783618277-502604272-id-11134207-7ras8-m63amicdu9qr7f@resize_w900_nl.webp', '2025-12-15 07:26:58', '2025-12-15 07:26:58');

-- --------------------------------------------------------

--
-- Table structure for table `SequelizeMeta`
--

CREATE TABLE `SequelizeMeta` (
  `name` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

--
-- Dumping data for table `SequelizeMeta`
--

INSERT INTO `SequelizeMeta` (`name`) VALUES
('20251215051925-create-user.js'),
('20251215055411-create-category.js'),
('20251215055637-create-product.js');

-- --------------------------------------------------------

--
-- Table structure for table `Users`
--

CREATE TABLE `Users` (
  `id` int(11) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `Users`
--

INSERT INTO `Users` (`id`, `email`, `password`, `createdAt`, `updatedAt`) VALUES
(1, 'admin@gmail.com', '$2b$10$.UHrXR0BVcvaC4Rh5wGzB.4XDvOCxHPAgIHf5toKZO0x1Sk4gerai', '2025-12-15 05:26:53', '2025-12-15 05:26:53');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `Categories`
--
ALTER TABLE `Categories`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `Products`
--
ALTER TABLE `Products`
  ADD PRIMARY KEY (`id`),
  ADD KEY `categoryId` (`categoryId`);

--
-- Indexes for table `SequelizeMeta`
--
ALTER TABLE `SequelizeMeta`
  ADD PRIMARY KEY (`name`),
  ADD UNIQUE KEY `name` (`name`);

--
-- Indexes for table `Users`
--
ALTER TABLE `Users`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `Categories`
--
ALTER TABLE `Categories`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `Products`
--
ALTER TABLE `Products`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `Users`
--
ALTER TABLE `Users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `Products`
--
ALTER TABLE `Products`
  ADD CONSTRAINT `products_ibfk_1` FOREIGN KEY (`categoryId`) REFERENCES `Categories` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
