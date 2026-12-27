# Experiment 04: Building a Basic GraphQL API

## Aim
Set up a basic GraphQL API using Express (`express@4`), `graphql@15`, and `express-graphql` with a `Student` type and `students` / `student(id)` queries, testable in GraphiQL.

## Steps to Run
```bash
cd Experiment-04-GraphQL-API
npm install
node server.js
```
Open `http://localhost:4000/graphql` in a browser and execute:
```graphql
query {
  students {
    id
    name
    age
    branch
  }
}
```
And for a single student:
```graphql
query {
  student(id: "1") {
    name
    branch
  }
}
```

## Screenshot
Save GraphiQL query & response screenshot as `../output/Experiment-04.png`.

## Result
*(Record your observation after running both queries in GraphiQL.)*
