
# Model Invocation

## What is Model Invocation?

Model Invocation means sending input
to an AI model and receiving its response.

## Important Method

- invoke()

## Example

```javascript
const response = await model.invoke(
  "What is JavaScript?"
);

console.log(response.content);
```

## Interview Questions and Answers

### Q1. What is Model Invocation?

It means calling an AI model with input
and getting an output.

### Q2. What is invoke() in LangChain?

invoke() sends input to a model
and returns its response.

### Q3. Is invoke() asynchronous?

Yes. It returns a Promise.

### Q4. Why do we use await with invoke()?

We use await to wait for the model response.

### Q5. What does a Chat Model return?

It returns an AI message containing
the generated response and other metadata.

## Practical Tasks

- [ ] Invoke Gemini with a question.
- [ ] Ask different questions.
- [ ] Print the response.
- [ ] Handle errors using try/catch.
