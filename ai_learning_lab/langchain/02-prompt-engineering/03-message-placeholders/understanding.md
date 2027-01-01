# 💬 Chat History & Memory

Abhi tak tumhara application har question ko independently process karta hai. Gemini ko previous conversation automatically yaad nahi rehti.

## 1. The Problem: Without Chat History

For example:

> **You:** What is JavaScript Closure?
>
> **AI:** Closure is a function that remembers its outer scope.
>
> **You:** Give me another example.
>
> **AI:** Another example of what?

⚠️ **Problem:** AI ko previous question ka context nahi mila, isliye woh second question properly understand nahi kar pa raha.

We need to maintain **Chat History**.

---

## 2. What is Chat History?

Chat History means storing previous messages between the user and AI so that the model can understand the context of the conversation.

**For example:**

> **Human:** What is JavaScript Closure?
>
> **AI:** Closure is a function that remembers its outer scope.
>
> **Human:** Give me another example.
>
> **AI:** Here is another example of JavaScript Closure.

✅ Now AI understands what "another example" refers to.

---

## 3. Implement Chat History in LangChain.js

We'll use:

- `ChatPromptTemplate`
- `MessagesPlaceholder`
- `HumanMessage`
- `AIMessage`
- `initChatModel`

### First, Understand `MessagesPlaceholder`

It allows us to dynamically insert previous conversation messages into our prompt.

