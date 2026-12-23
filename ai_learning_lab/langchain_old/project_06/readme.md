what is Runnable in langchain?

In LangChain, a Runnable is the core foundational interface and building block used to standardize how different AI components are executed and connected.



In LangChain, a Runnable is the core building block and standard interface that allows different components (like prompt templates, language models, and output parsers) to be chained together into workflows.

Because every component implements the Runnable interface, they all share the exact same methods—such as .invoke(), .stream(), and .batch()—making it easy to connect them using the .pipe() method (known as the LangChain Expression Language, or LCEL).


Core Methods of a Runnable

• .invoke(): Calls the chain on a single input and waits for the complete output.
• .stream(): Streams back chunks of the response as they are generated.
• .batch(): Processes an array of inputs in parallel.
• .pipe(): Links the output of one Runnable directly into the input of the next.


Creating Custom Runnables

If you want to insert your own custom JavaScript logic (like formatting data or fetching from a database) into a chain, you can wrap any function in a RunnableLambda


RunnableLambda. Wraps any custom Python or JavaScript function so it can act as a Runnable and be piped into a chain.