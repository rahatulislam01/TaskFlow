import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { fileURLToPath } from 'node:url';

dotenv.config({ path: fileURLToPath(new URL('../.env', import.meta.url)) });
const { connectDB } = await import('../config/db.js');

const DATABASE_NAME = 'TaskFlow';
const COLLECTION_NAME = 'connection_test';
const TEST_FILTER = { project: 'TaskFlow' };
const TEST_DOCUMENT = {
  message: 'TaskFlow database initialized successfully',
  project: 'TaskFlow',
  createdAt: new Date(),
};

async function initDatabase() {
  let conn;

  try {
    // 2. Reuse the existing connectDB() — no new MongoDB connection created
    conn = await connectDB();

    const db = conn.connection.db;
    console.log(`Database selected: ${conn.connection.name || DATABASE_NAME}`);

    // 3. Create/get the connection_test collection (MongoDB creates collections lazily on first insert)
    const collection = db.collection(COLLECTION_NAME);
    console.log(`Collection '${COLLECTION_NAME}' ready.`);

    // 4. Upsert test document — replaces if exists, inserts if not. No duplicates on repeated runs.
    const updateResult = await collection.updateOne(
      TEST_FILTER,
      { $set: TEST_DOCUMENT },
      { upsert: true }
    );

    if (updateResult.upsertedCount > 0) {
      console.log('Test document inserted.');
    } else {
      console.log('Test document replaced (already existed).');
    }

    // 5. Read the inserted document back to verify
    const retrievedDoc = await collection.findOne(TEST_FILTER);

    if (!retrievedDoc) {
      throw new Error('Failed to retrieve the test document after insertion.');
    }

    console.log('Test document successfully retrieved:');
    console.log(JSON.stringify(retrievedDoc, null, 2));

    console.log('Database initialization completed successfully.');
  } catch (error) {
    console.error('Database initialization failed:', error.message);
    process.exit(1);
  } finally {
    // 6. Close the MongoDB connection after execution
    try {
      await mongoose.connection.close();
      console.log('MongoDB connection closed.');
    } catch (closeError) {
      console.error('Error closing MongoDB connection:', closeError.message);
    }
  }
}

initDatabase();
