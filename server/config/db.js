import mongoose from 'mongoose';
import dns from 'node:dns';

// Some Windows setups point Node's DNS resolver at a local stub that refuses
// MongoDB Atlas SRV queries. Allow an override for restricted networks.
const dnsServers = (process.env.DNS_SERVERS || '8.8.8.8,8.8.4.4')
  .split(',')
  .map((server) => server.trim())
  .filter(Boolean);
if (dnsServers.length) dns.setServers(dnsServers);
let isConnected = false;

export const connectDB = async () => {
  if (isConnected) {
    return;
  }

  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI environment variable is not defined');
  }

  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      ...(process.env.DB_NAME ? { dbName: process.env.DB_NAME } : {}),
      serverSelectionTimeoutMS: 30000, // 30s timeout for server selection
      socketTimeoutMS: 45000, // 45s socket timeout
      connectTimeoutMS: 30000, // 30s initial connection timeout
    });

    isConnected = true;
    console.log('MongoDB connected successfully.');
    return conn;
  } catch (error) {
    isConnected = false;
    throw error;
  }
};
