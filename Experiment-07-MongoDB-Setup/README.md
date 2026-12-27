# Experiment 07: MongoDB Database and Collection Setup

## Aim
Connect to MongoDB (local or Atlas), create the `studentDB` database and `students` collection, insert a sample student document, and verify with `find()`, `show dbs`, and `show collections`.

## Steps to Run (Local MongoDB)
1. Ensure the MongoDB service is running locally (`mongod` / Windows Service `MongoDB`).
2. Open a terminal and run:
   ```bash
   mongosh
   ```
3. Run the commands listed in [`commands.txt`](./commands.txt) one by one.

*(If using MongoDB Atlas instead: create a free cluster, create a database user with a strong password, restrict the IP access list to your IP, and connect using `mongosh "<your-connection-string>"`. Never commit your URI or password.)*

## Screenshot
Save the `mongosh` terminal output showing `use studentDB`, `createCollection`, `insertOne`, `find()`, `show dbs`, and `show collections` as `../output/Experiment-07.png`.

## Result
*(Record your observation after executing the commands in `mongosh`.)*
