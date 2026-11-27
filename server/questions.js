export const questionBank = {
  beginner: [
    ['JavaScript', 'What is the difference between let and const? Can you change the contents of an object assigned to const?', 'Both are block scoped. You can reassign a let binding. A const binding cannot be reassigned, but its object properties can change.'],
    ['React', 'What is the difference between props and state in React?', 'Props are inputs from a parent. State is component memory managed through state setters. Changes can trigger a render.'],
    ['Node.js', 'How does async/await help when reading data from a database?', 'An async function returns a promise. Await pauses that function until the promise settles while other work can continue. Handle rejection with try/catch.'],
    ['Express', 'What is Express middleware? Give one example of where you would use it.', 'Middleware runs during the request-response cycle. It can handle the response or call next(). Examples include parsing JSON and validating input.'],
    ['MongoDB', 'How do a document and a collection relate in MongoDB?', 'A document is a record with fields and values. A collection groups documents. Documents in a collection can have different fields.'],
  ],
  intermediate: [
    ['JavaScript', 'When would you use Promise.all, and what happens if one promise rejects?', 'Use it for independent asynchronous work when every result is needed. It rejects on the first rejection, without cancelling the other operations.'],
    ['React', 'Why should a list use a stable ID as its key when items can be reordered?', 'Keys help React match items between renders. Stable IDs preserve the correct component identity and state after a reorder.'],
    ['Node.js', 'Why can CPU-intensive work slow down other requests even in an async Express handler?', 'JavaScript runs on the event loop. CPU-heavy synchronous work blocks it. Worker threads can handle suitable CPU-intensive tasks.'],
    ['Express', 'How would you prevent two simultaneous requests from creating duplicate accounts with the same email?', 'Normalize email and enforce a unique database index. Catch duplicate-key errors and return HTTP 409. A lookup before insert alone has a race.'],
    ['MongoDB', 'How would you index a query that filters interviews by userId and sorts newest first by createdAt?', 'Create a compound index on userId ascending and createdAt descending. The equality filter on userId precedes the sort field.'],
  ],
};
