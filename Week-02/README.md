# Week 2 • Working with support tickets

Five JavaScript functions process a small list of fictional tickets. Each ticket has an ID, title, priority and status. The examples import the functions from `tickets.js`.

Run these commands in this folder using Node.js. No npm packages are needed.

```sh
node examples.js
node debug.js
node test_tickets.js
```

## Solutions

1. **Clean a title.** Trim both ends and replace consecutive whitespace with a single space. This keeps the original capitalisation.
2. **Remove repeated labels.** Trim each label and convert it to lowercase before checking the result array. Skip blank labels and keep the first occurrence of each value.
3. **Count by status.** Start each counter at zero. Read every ticket once and increase its matching counter. Unrecognised statuses go into the other group. The sample has two open tickets, one in progress and one done.
4. **List urgent work.** Keep high-priority tickets whose status is anything except Done. Ticket 102 is high priority but finished, so the sample returns 101 and 104.
5. **Search titles.** Match a lowercase keyword against each lowercase title. Return matching IDs in input order. Searching for "login" returns 101 and 102. A blank query returns an empty list.

## Debugging

Using a Set directly on the five raw labels kept spaces, capitalisation differences and a blank label. Cleaning first leaves only "ui" and "bug". The debug script reproduces both results. The test script checks four cases per function.

AI-assisted practice for BIT Open Hiring Challenges using synthetic records.
