Let's understand RunnableBranch with a real-world example.
1. What is RunnableBranch?
RunnableBranch is used when you want to execute different chains depending on a condition.

In simple words:

If this condition is true → Run Chain A. Otherwise → Run Chain B.

For example, suppose you are building an AI chatbot.

A user can ask two types of questions:
- Technical questions: "What is Node.js?"
- General questions: "What is the capital of India?"

You want different prompts for these two types of questions.
======================================
             Image(check for understanding)
======================================

4. Understand the important part
The main logic is:
- RunnableBranch.from() creates conditional workflows.
- First argument is a condition.
- Second argument is the Runnable to execute when that condition is true.
- Last Runnable is the default branch if no condition matches.

5. Practical applications
You can use RunnableBranch in:
- Customer support: Billing query vs delivery query.
- E-commerce: Product search vs order tracking.
- AI chatbot: Technical vs general questions.
- RAG: Different retrieval workflows for different query types.