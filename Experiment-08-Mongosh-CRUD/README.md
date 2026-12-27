# Experiment 08: MongoDB CRUD Operations Using `mongosh`

## Aim
Perform `insertMany`, `find`, `find` with `$gt`, `updateOne` with `$set`, `findOne`, and `deleteOne` operations on `studentDB.students` using `mongosh`.

## Steps to Run
1. Open `mongosh` and switch to `studentDB`.
2. First clear the Experiment 07 sample document (`db.students.deleteMany({})`) after confirming you no longer need it.
3. Run the commands in [`crud-commands.txt`](./crud-commands.txt) step by step.

## Note on `$gt: 20` Query
Before updating Diya's age from 21 to 22, `db.students.find({ age: { $gt: 20 } })` returns **three** students:
- `CSE102` — Diya (21)
- `CSE103` — Kabir (22)
- `CSE105` — Rohan (23)

*(The lab manual's Output Verification paragraph on p. 24 mistakenly omits Diya, even though its sample output on p. 23 includes her.)*

## Screenshot
Save the `mongosh` session output as `../output/Experiment-08.png` (or multiple screenshots if needed).

## Result
*(Record your observation after executing all CRUD commands in `mongosh`.)*
